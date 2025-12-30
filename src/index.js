/**
 * Auto-Dev Brain Server
 * Server NodeJS dùng MegaLLM để sinh prompt cho Kiro IDE
 */
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { v4 as uuidv4 } from "uuid";

import {
  loadMemory,
  saveMemory,
  addHistoryEntry,
  updateHistoryEntry,
  resetMemory
} from "./memoryStore.js";
import { buildNextPrompt, buildSystemPrompt } from "./promptBuilder.js";
import { generateLLMResponse, checkLLMHealth } from "./llmClient.js";
import logger from "./utils/logger.js";
import {
  validateNextPromptRequest,
  validateReportResultRequest,
  validateMemoryInitRequest
} from "./utils/validator.js";
import { HTTP_STATUS } from "../config/constants.js";
import autoPilot from "./autopilot.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Serve static files (Dashboard)
app.use(express.static('public'));

// Serve markdown files
app.get('/*.md', (req, res) => {
  const filename = req.path.substring(1);
  res.sendFile(filename, { root: '.' }, (err) => {
    if (err) {
      res.status(404).send('File not found');
    }
  });
});

// Request logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info(`${req.method} ${req.path} - ${res.statusCode} - ${duration}ms`);
  });
  next();
});

// Error handling middleware
app.use((err, req, res, next) => {
  logger.error(`Unhandled error: ${err.message}`, { stack: err.stack });
  res.status(HTTP_STATUS.INTERNAL_ERROR).json({
    error: 'Internal server error',
    message: err.message
  });
});

// ==================== ROUTES CƠ BẢN ====================

/**
 * Health check endpoint
 */
app.get("/health", async (req, res) => {
  try {
    const mem = await loadMemory();
    const llmHealth = await checkLLMHealth();
    
    res.json({
      status: "ok",
      time: new Date().toISOString(),
      uptime: process.uptime(),
      memory: {
        project: mem.project,
        historyCount: mem.history?.length || 0,
        goalsCount: mem.goals?.length || 0
      },
      llm: llmHealth
    });
  } catch (error) {
    logger.error(`Health check failed: ${error.message}`);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      status: "error",
      error: error.message
    });
  }
});

/**
 * Debug endpoint - xem trạng thái chi tiết
 */
app.get("/debug", async (req, res) => {
  try {
    const mem = await loadMemory();
    const recentHistory = (mem.history || []).slice(-10);
    
    res.json({
      server: {
        uptime: process.uptime(),
        nodeVersion: process.version,
        platform: process.platform,
        memory: process.memoryUsage()
      },
      project: {
        name: mem.project,
        goals: mem.goals,
        rules: mem.rules,
        createdAt: mem.createdAt,
        updatedAt: mem.updatedAt
      },
      history: {
        total: mem.history?.length || 0,
        completed: mem.history?.filter(h => h.status === 'done').length || 0,
        failed: mem.history?.filter(h => h.status === 'failed').length || 0,
        pending: mem.history?.filter(h => h.status === 'pending').length || 0,
        recent: recentHistory
      },
      env: {
        port: PORT,
        llmProvider: 'megallm',
        llmModel: process.env.MEGALLM_MODEL,
        llmBaseUrl: process.env.MEGALLM_BASE_URL
      }
    });
  } catch (error) {
    logger.error(`Debug endpoint failed: ${error.message}`);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: error.message
    });
  }
});

/**
 * Get memory
 */
app.get("/memory", async (req, res) => {
  try {
    const mem = await loadMemory();
    res.json(mem);
  } catch (error) {
    logger.error(`Get memory failed: ${error.message}`);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: error.message
    });
  }
});

/**
 * Initialize/update memory
 */
app.post("/memory/init", async (req, res) => {
  try {
    const validation = validateMemoryInitRequest(req.body);
    if (!validation.valid) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        error: 'Validation failed',
        details: validation.errors
      });
    }

    const { project, goals, rules } = req.body;
    const mem = await loadMemory();

    if (project) mem.project = project;
    if (Array.isArray(goals)) mem.goals = goals;
    if (Array.isArray(rules)) mem.rules = rules;

    await saveMemory(mem);
    logger.info(`Memory initialized: ${project || mem.project}`);
    
    res.json(mem);
  } catch (error) {
    logger.error(`Memory init failed: ${error.message}`);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: error.message
    });
  }
});

/**
 * Reset memory về trạng thái ban đầu
 */
app.post("/memory/reset", async (req, res) => {
  try {
    const mem = await resetMemory();
    logger.info("Memory reset successfully");
    res.json(mem);
  } catch (error) {
    logger.error(`Memory reset failed: ${error.message}`);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: error.message
    });
  }
});

/**
 * Get history
 */
app.get("/history", async (req, res) => {
  try {
    const mem = await loadMemory();
    const limit = parseInt(req.query.limit) || 50;
    const history = (mem.history || []).slice(-limit);
    
    res.json({
      total: mem.history?.length || 0,
      limit,
      items: history
    });
  } catch (error) {
    logger.error(`Get history failed: ${error.message}`);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: error.message
    });
  }
});

// ==================== AUTO-PILOT ENDPOINTS ====================

/**
 * Start auto-pilot mode
 */
app.post("/autopilot/start", async (req, res) => {
  try {
    const mode = req.body.mode || 'prompt'; // 'prompt' hoặc 'screen'
    const result = await autoPilot.start(mode);
    logger.info(`Auto-pilot started via API (mode: ${mode})`);
    res.json(result);
  } catch (error) {
    logger.error(`Auto-pilot start failed: ${error.message}`);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: error.message
    });
  }
});

/**
 * Stop auto-pilot mode
 */
app.post("/autopilot/stop", (req, res) => {
  try {
    const result = autoPilot.stop();
    logger.info("Auto-pilot stopped via API");
    res.json(result);
  } catch (error) {
    logger.error(`Auto-pilot stop failed: ${error.message}`);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: error.message
    });
  }
});

/**
 * Toggle auto-pilot mode (start/stop)
 */
app.post("/autopilot/toggle", async (req, res) => {
  try {
    const result = await autoPilot.toggle();
    logger.info(`Auto-pilot toggled: ${result.message}`);
    res.json(result);
  } catch (error) {
    logger.error(`Auto-pilot toggle failed: ${error.message}`);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: error.message
    });
  }
});

/**
 * Get auto-pilot status
 */
app.get("/autopilot/status", (req, res) => {
  try {
    const status = autoPilot.getStatus();
    res.json(status);
  } catch (error) {
    logger.error(`Auto-pilot status failed: ${error.message}`);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: error.message
    });
  }
});

/**
 * Set auto-pilot mode
 */
app.post("/autopilot/mode", (req, res) => {
  try {
    const { mode } = req.body;
    if (!mode || !['prompt', 'screen'].includes(mode)) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        error: 'Invalid mode. Must be "prompt" or "screen"'
      });
    }
    const success = autoPilot.setMode(mode);
    res.json({ success, mode });
  } catch (error) {
    logger.error(`Auto-pilot mode set failed: ${error.message}`);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: error.message
    });
  }
});

/**
 * Screen scan endpoint - Scan và phân tích màn hình
 */
app.post("/screen/scan", async (req, res) => {
  try {
    const { analyzeScreen } = await import('./visionAnalyzer.js');
    const context = req.body.context || '';
    
    logger.info('Screen scan requested via API');
    const analysis = await analyzeScreen(context);
    
    res.json({
      success: true,
      analysis
    });
  } catch (error) {
    logger.error(`Screen scan failed: ${error.message}`);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: error.message
    });
  }
});

// ==================== MCP ENDPOINTS ====================

/**
 * MCP Endpoint: Xin prompt tiếp theo từ LLM
 * Được gọi bởi AutoHotkey F8 → Kiro → MCP
 */
app.post("/mcp/next-prompt", async (req, res) => {
  const requestStart = Date.now();
  
  try {
    // Validate input
    const validation = validateNextPromptRequest(req.body);
    if (!validation.valid) {
      logger.warn(`Invalid next-prompt request: ${validation.errors.join(', ')}`);
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        error: 'Validation failed',
        details: validation.errors
      });
    }

    const { project, kiroSummary, lastPrompt, lastResult } = req.body;

    // Load memory
    const mem = await loadMemory();
    
    // Update project name nếu có
    if (project && mem.project !== project) {
      mem.project = project;
      await saveMemory(mem);
      logger.info(`Project name updated: ${project}`);
    }

    // Build prompts
    const systemPrompt = buildSystemPrompt();
    const userPrompt = buildNextPrompt(mem, {
      kiroSummary,
      lastPrompt,
      lastResult
    });

    logger.info("Generating next prompt from LLM...");

    // Call LLM
    const llmText = await generateLLMResponse({
      system: systemPrompt,
      prompt: userPrompt
    });

    // Create history entry
    const stepId = uuidv4();
    const entry = {
      id: stepId,
      step: (mem.history?.length || 0) + 1,
      createdAt: new Date().toISOString(),
      promptForKiro: llmText.trim(),
      kiroSummaryBefore: kiroSummary || null,
      lastPrompt: lastPrompt || null,
      lastResult: lastResult || null,
      status: "pending"
    };

    await addHistoryEntry(entry);

    const duration = Date.now() - requestStart;
    logger.info(`Next prompt generated successfully - stepId: ${stepId}, duration: ${duration}ms`);

    res.json({
      stepId,
      prompt: entry.promptForKiro,
      step: entry.step
    });
  } catch (error) {
    logger.error(`Next prompt generation failed: ${error.message}`, { stack: error.stack });
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: "Failed to generate next prompt",
      detail: error.message
    });
  }
});

/**
 * MCP Endpoint: Kiro báo cáo kết quả sau khi hoàn thành nhiệm vụ
 * Được gọi bởi AutoHotkey F9 → Kiro → MCP
 */
app.post("/mcp/report-result", async (req, res) => {
  try {
    // Validate input
    const validation = validateReportResultRequest(req.body);
    if (!validation.valid) {
      logger.warn(`Invalid report-result request: ${validation.errors.join(', ')}`);
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        error: 'Validation failed',
        details: validation.errors
      });
    }

    const { stepId, resultSummary, status = "done", kiroSummary } = req.body;

    logger.info(`Updating step ${stepId} with status: ${status}`);

    // Update history entry
    const updated = await updateHistoryEntry(stepId, {
      status,
      resultSummary: resultSummary || null,
      kiroSummaryAfter: kiroSummary || null,
      finishedAt: new Date().toISOString()
    });

    if (!updated) {
      logger.warn(`Step not found: ${stepId}`);
      return res.status(HTTP_STATUS.NOT_FOUND).json({
        error: "History step not found",
        stepId
      });
    }

    logger.info(`Step ${stepId} updated successfully`);

    res.json({
      success: true,
      step: updated
    });
  } catch (error) {
    logger.error(`Report result failed: ${error.message}`, { stack: error.stack });
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: "Failed to update result",
      detail: error.message
    });
  }
});

// ==================== SERVER STARTUP ====================

const server = app.listen(PORT, () => {
  logger.info(`Auto-dev brain server started on http://localhost:${PORT}`);
  logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
  logger.info(`LLM Provider: MegaLLM (${process.env.MEGALLM_MODEL || 'gpt-4'})`);
});

// Handle server errors (e.g., port already in use)
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    logger.error(`ERROR: Port ${PORT} is already in use!`);
    logger.error('Solutions:');
    logger.error('   1. Stop the process using port 3000');
    logger.error('   2. Or run: CHAY_TAT_CA.bat (it will auto-kill the process)');
    logger.error('   3. Or change PORT in .env file');
    process.exit(1);
  } else {
    logger.error('ERROR: Server error:', error);
    process.exit(1);
  }
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down gracefully...');
  server.close(() => {
    logger.info('Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  logger.info('SIGINT received, shutting down gracefully...');
  server.close(() => {
    logger.info('Server closed');
    process.exit(0);
  });
});
