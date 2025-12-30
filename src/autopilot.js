/**
 * Auto-Pilot Mode - AI tự động làm việc liên tục
 * Tự động: Request task → Execute → Report → Repeat
 * Mode mới: Screen Scan → Analyze → Execute → Repeat
 */
import logger from './utils/logger.js';
import { generateLLMResponse } from './llmClient.js';
import { loadMemory, addHistoryEntry, updateHistoryEntry } from './memoryStore.js';
import { buildNextPrompt, buildSystemPrompt } from './promptBuilder.js';
import { analyzeScreen } from './visionAnalyzer.js';
import { executeActions } from './autoExecutor.js';
import { v4 as uuidv4 } from 'uuid';

class AutoPilot {
  constructor() {
    this.isRunning = false;
    this.mode = 'prompt'; // 'prompt' hoặc 'screen'
    this.currentStepId = null;
    this.taskCount = 0;
    this.successCount = 0;
    this.failCount = 0;
    this.interval = null;
  }

  /**
   * Start auto-pilot mode
   * @param {string} mode - 'prompt' hoặc 'screen'
   */
  async start(mode = 'prompt') {
    if (this.isRunning) {
      logger.warn('Auto-pilot already running');
      return { success: false, message: 'Already running' };
    }

    this.isRunning = true;
    this.mode = mode || 'prompt';
    this.taskCount = 0;
    this.successCount = 0;
    this.failCount = 0;

    logger.info(`AUTO-PILOT MODE STARTED (mode: ${this.mode})`);

    // Start the loop
    this.runLoop();

    return {
      success: true,
      message: `Auto-pilot started in ${this.mode} mode`,
      status: this.getStatus()
    };
  }

  /**
   * Stop auto-pilot mode
   */
  stop() {
    if (!this.isRunning) {
      return { success: false, message: 'Not running' };
    }

    this.isRunning = false;
    if (this.interval) {
      clearTimeout(this.interval);
      this.interval = null;
    }

    logger.info('AUTO-PILOT MODE STOPPED');
    logger.info(`Stats: ${this.successCount} success, ${this.failCount} failed, ${this.taskCount} total`);

    return {
      success: true,
      message: 'Auto-pilot stopped',
      stats: {
        total: this.taskCount,
        success: this.successCount,
        failed: this.failCount
      }
    };
  }

  /**
   * Main loop - tự động request task và execute
   */
  async runLoop() {
    if (!this.isRunning) return;

    try {
      logger.info(`[Auto-Pilot] Starting task #${this.taskCount + 1} (mode: ${this.mode})`);

      if (this.mode === 'screen') {
        // Screen scan mode: Scan → Analyze → Execute
        await this.runScreenScanLoop();
      } else {
        // Prompt mode: Request task → Execute → Report
        await this.runPromptLoop();
      }

    } catch (error) {
      logger.error(`[Auto-Pilot] Error in loop: ${error.message}`);
      this.failCount++;
      this.scheduleNext(10000); // Retry after 10s
    }
  }

  /**
   * Prompt mode loop
   */
  async runPromptLoop() {
    // Step 1: Request next task
    const task = await this.requestNextTask();
    if (!task) {
      logger.error('[Auto-Pilot] Failed to get next task');
      this.failCount++;
      this.scheduleNext(10000);
      return;
    }

    logger.info(`[Auto-Pilot] Task received: ${task.prompt.substring(0, 100)}...`);

    // Step 2: Simulate execution
    await this.simulateExecution(task);

    // Step 3: Report result
    const reported = await this.reportResult(task.stepId, 'done', 'Task completed by auto-pilot');
    if (reported) {
      this.successCount++;
      logger.info(`[Auto-Pilot] Task #${this.taskCount} completed successfully`);
    } else {
      this.failCount++;
      logger.error(`[Auto-Pilot] Failed to report task #${this.taskCount}`);
    }

    // Step 4: Schedule next task
    this.scheduleNext(5000);
  }

  /**
   * Screen scan mode loop
   */
  async runScreenScanLoop() {
    try {
      // Step 1: Load context từ memory
      const mem = await loadMemory();
      const context = `Project: ${mem.project || 'Unknown'}. Goals: ${(mem.goals || []).join(', ')}. Last task: ${mem.history?.[mem.history.length - 1]?.promptForKiro || 'None'}`;

      // Step 2: Scan và phân tích màn hình
      logger.info('[Auto-Pilot] Scanning screen...');
      const analysis = await analyzeScreen(context);

      logger.info(`[Auto-Pilot] Screen analysis: ${analysis.description.substring(0, 100)}...`);
      logger.info(`[Auto-Pilot] Suggested actions: ${analysis.suggestedActions.length}`);

      // Step 3: Thực hiện các hành động được đề xuất
      if (analysis.suggestedActions.length > 0) {
        logger.info('[Auto-Pilot] Executing actions...');
        const result = await executeActions(analysis.suggestedActions);

        logger.info(`[Auto-Pilot] Actions completed: ${result.success} success, ${result.failed} failed`);

        // Step 4: Lưu vào history
        const stepId = uuidv4();
        const entry = {
          id: stepId,
          step: (mem.history?.length || 0) + 1,
          createdAt: new Date().toISOString(),
          promptForKiro: `Screen scan analysis: ${analysis.description}`,
          resultSummary: `Executed ${result.success} actions. ${analysis.analysis}`,
          kiroSummaryBefore: analysis.description.substring(0, 200),
          kiroSummaryAfter: `Actions executed: ${result.success}/${result.success + result.failed}`,
          status: result.failed === 0 ? 'done' : 'partial',
          autopilot: true,
          mode: 'screen',
          actions: analysis.suggestedActions,
          actionResults: result.results
        };

        await addHistoryEntry(entry);
        this.taskCount++;
        this.currentStepId = stepId;

        if (result.failed === 0) {
          this.successCount++;
        } else {
          this.failCount++;
        }
      } else {
        logger.warn('[Auto-Pilot] No actions suggested, waiting...');
        this.failCount++;
      }

      // Step 5: Schedule next scan
      this.scheduleNext(3000); // Scan lại sau 3s

    } catch (error) {
      logger.error(`[Auto-Pilot] Screen scan loop error: ${error.message}`);
      this.failCount++;
      this.scheduleNext(5000);
    }
  }

  /**
   * Request next task from AI
   */
  async requestNextTask() {
    try {
      const mem = await loadMemory();

      // Build prompts
      const systemPrompt = buildSystemPrompt();
      const userPrompt = buildNextPrompt(mem, {
        kiroSummary: `Auto-pilot mode - Task #${this.taskCount + 1}`,
        lastPrompt: null,
        lastResult: null
      });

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
        kiroSummaryBefore: `Auto-pilot task #${this.taskCount + 1}`,
        status: 'pending',
        autopilot: true
      };

      await addHistoryEntry(entry);
      this.taskCount++;
      this.currentStepId = stepId;

      return {
        stepId,
        prompt: entry.promptForKiro,
        step: entry.step
      };

    } catch (error) {
      logger.error(`[Auto-Pilot] Request task failed: ${error.message}`);
      return null;
    }
  }

  /**
   * Simulate task execution (trong thực tế, Kiro sẽ execute)
   */
  async simulateExecution(task) {
    // Simulate work time (2-5 seconds)
    const workTime = 2000 + Math.random() * 3000;
    logger.info(`[Auto-Pilot] Executing task... (${Math.round(workTime / 1000)}s)`);
    await new Promise(resolve => setTimeout(resolve, workTime));
  }

  /**
   * Report task result
   */
  async reportResult(stepId, status, summary) {
    try {
      const updated = await updateHistoryEntry(stepId, {
        status,
        resultSummary: summary,
        kiroSummaryAfter: `Auto-pilot completed`,
        finishedAt: new Date().toISOString()
      });

      return updated !== null;
    } catch (error) {
      logger.error(`[Auto-Pilot] Report failed: ${error.message}`);
      return false;
    }
  }

  /**
   * Schedule next task
   */
  scheduleNext(delay) {
    if (!this.isRunning) return;

    this.interval = setTimeout(() => {
      this.runLoop();
    }, delay);
  }

  /**
   * Get current status
   */
  getStatus() {
    return {
      running: this.isRunning,
      mode: this.mode,
      taskCount: this.taskCount,
      successCount: this.successCount,
      failCount: this.failCount,
      currentStepId: this.currentStepId
    };
  }

  /**
   * Set mode
   */
  setMode(mode) {
    if (this.isRunning) {
      logger.warn('Cannot change mode while running');
      return false;
    }
    this.mode = mode;
    logger.info(`Auto-pilot mode set to: ${mode}`);
    return true;
  }

  /**
   * Toggle auto-pilot (start/stop)
   */
  async toggle() {
    if (this.isRunning) {
      return this.stop();
    } else {
      return await this.start();
    }
  }
}

// Singleton instance
const autoPilot = new AutoPilot();

export default autoPilot;
