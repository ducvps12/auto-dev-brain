/**
 * LLM Client với retry logic và error handling
 * Sử dụng MegaLLM gateway qua OpenAI SDK
 */
import dotenv from "dotenv";
import OpenAI from "openai";
import logger from "./utils/logger.js";
import { sleep } from "./utils/helpers.js";
import { LLM_CONFIG } from "../config/constants.js";

dotenv.config();

const apiKey = process.env.MEGALLM_API_KEY;
const baseURL = process.env.MEGALLM_BASE_URL || "https://ai.megallm.io/v1";
const defaultModel = process.env.MEGALLM_MODEL || "gpt-4";

if (!apiKey) {
  logger.warn("MEGALLM_API_KEY chua duoc cau hinh trong .env");
}

// OpenAI client nhưng trỏ sang gateway MegaLLM
const client = new OpenAI({
  apiKey,
  baseURL,
  timeout: LLM_CONFIG.TIMEOUT_MS
});

/**
 * Gọi LLM qua MegaLLM với retry logic
 * @param {{ system?: string, prompt: string, model?: string, temperature?: number }} params
 * @returns {Promise<string>} Response text từ LLM
 */
export async function generateLLMResponse({ 
  system, 
  prompt, 
  model,
  temperature = LLM_CONFIG.DEFAULT_TEMPERATURE 
}) {
  if (!apiKey) {
    throw new Error("MEGALLM_API_KEY chưa được cấu hình");
  }

  const useModel = model || defaultModel;
  const startTime = Date.now();

  // Build messages
  const messages = [];
  if (system) {
    messages.push({ role: "system", content: system });
  }
  messages.push({ role: "user", content: prompt });

  // Retry logic
  let lastError;
  for (let attempt = 1; attempt <= LLM_CONFIG.MAX_RETRIES; attempt++) {
    try {
      logger.info(`LLM request attempt ${attempt}/${LLM_CONFIG.MAX_RETRIES} - model: ${useModel}`);
      
      const response = await client.chat.completions.create({
        model: useModel,
        messages,
        temperature
      });

      const content = response.choices[0]?.message?.content ?? "";
      const latency = Date.now() - startTime;
      
      logger.info(`LLM response received - latency: ${latency}ms, length: ${content.length} chars`);
      
      return content;
    } catch (error) {
      lastError = error;
      logger.error(`LLM request failed (attempt ${attempt}/${LLM_CONFIG.MAX_RETRIES}): ${error.message}`);
      
      // Nếu chưa hết retry, đợi rồi thử lại
      if (attempt < LLM_CONFIG.MAX_RETRIES) {
        const delay = LLM_CONFIG.RETRY_DELAY_MS * attempt;
        logger.info(`Retrying after ${delay}ms...`);
        await sleep(delay);
      }
    }
  }

  // Hết retry vẫn lỗi
  logger.error(`LLM request failed after ${LLM_CONFIG.MAX_RETRIES} attempts`);
  throw new Error(`LLM request failed: ${lastError.message}`);
}

/**
 * Health check cho LLM connection (không gọi API thật)
 */
export async function checkLLMHealth() {
  // Chỉ check config, không gọi API để tránh tốn quota
  if (!apiKey) {
    return {
      status: 'error',
      model: defaultModel,
      baseURL,
      error: 'API key not configured'
    };
  }
  
  return {
    status: 'ok',
    model: defaultModel,
    baseURL,
    configured: true
  };
}
