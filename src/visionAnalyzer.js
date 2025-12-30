/**
 * Vision Analyzer - Phân tích màn hình bằng AI Vision
 */
import OpenAI from 'openai';
import dotenv from 'dotenv';
import { captureScreenBase64 } from './screenScanner.js';
import logger from './utils/logger.js';
import { LLM_CONFIG } from '../config/constants.js';

dotenv.config();

const apiKey = process.env.MEGALLM_API_KEY;
const baseURL = process.env.MEGALLM_BASE_URL || "https://ai.megallm.io/v1";
const visionModel = process.env.MEGALLM_VISION_MODEL || "gpt-4-vision-preview";

if (!apiKey) {
  logger.warn("MEGALLM_API_KEY chua duoc cau hinh trong .env");
}

const client = new OpenAI({
  apiKey,
  baseURL,
  timeout: LLM_CONFIG.TIMEOUT_MS
});

/**
 * Phân tích màn hình và trả về mô tả + hành động đề xuất
 * @param {string} context - Context về dự án/task hiện tại
 * @returns {Promise<{description: string, actions: Array, analysis: string}>}
 */
export async function analyzeScreen(context = '') {
  try {
    logger.info('Analyzing screen with AI Vision...');
    
    // Chụp màn hình
    let base64Image;
    try {
      base64Image = await captureScreenBase64();
    } catch (error) {
      if (error.message.includes('screenshot-desktop not available')) {
        logger.error('screenshot-desktop not available - cannot analyze screen');
        throw new Error('Screen capture not available. Please install Visual Studio Build Tools and run: npm install');
      }
      throw error;
    }
    
    // Build prompt
    const systemPrompt = `Bạn là AI assistant chuyên phân tích màn hình máy tính và đề xuất hành động tiếp theo.

Nhiệm vụ của bạn:
1. Mô tả chi tiết những gì bạn thấy trên màn hình
2. Xác định các UI elements (buttons, inputs, menus, etc.)
3. Đề xuất hành động cụ thể để thực hiện task
4. Trả về JSON với format:
{
  "description": "Mô tả màn hình",
  "uiElements": ["element1", "element2"],
  "suggestedActions": [
    {"type": "click", "target": "button name", "reason": "why"},
    {"type": "type", "text": "text to type", "reason": "why"},
    {"type": "wait", "duration": 2000, "reason": "why"}
  ],
  "analysis": "Phân tích tình huống và đề xuất"
}`;

    const userPrompt = context 
      ? `Context hiện tại: ${context}\n\nHãy phân tích màn hình và đề xuất hành động tiếp theo.`
      : `Hãy phân tích màn hình và đề xuất hành động tiếp theo.`;

    // Call Vision API
    const response = await client.chat.completions.create({
      model: visionModel,
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: [
            { type: "text", text: userPrompt },
            {
              type: "image_url",
              image_url: {
                url: `data:image/png;base64,${base64Image}`
              }
            }
          ]
        }
      ],
      max_tokens: 1000,
      temperature: 0.7
    });

    const content = response.choices[0]?.message?.content ?? '';
    logger.info(`Screen analysis completed (${content.length} chars)`);

    // Parse JSON response
    try {
      // Tìm JSON trong response (có thể có text trước/sau)
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          description: parsed.description || content,
          uiElements: parsed.uiElements || [],
          suggestedActions: parsed.suggestedActions || [],
          analysis: parsed.analysis || content,
          raw: content
        };
      }
    } catch (parseError) {
      logger.warn(`Failed to parse JSON from vision response: ${parseError.message}`);
    }

    // Fallback: trả về text response
    return {
      description: content,
      uiElements: [],
      suggestedActions: [],
      analysis: content,
      raw: content
    };

  } catch (error) {
    logger.error(`Vision analysis failed: ${error.message}`);
    throw error;
  }
}

/**
 * Phân tích màn hình và trả về mô tả đơn giản
 * @param {string} question - Câu hỏi cụ thể về màn hình
 * @returns {Promise<string>} Mô tả màn hình
 */
export async function describeScreen(question = 'Mô tả màn hình này') {
  try {
    let base64Image;
    try {
      base64Image = await captureScreenBase64();
    } catch (error) {
      if (error.message.includes('screenshot-desktop not available')) {
        logger.error('screenshot-desktop not available - cannot describe screen');
        throw new Error('Screen capture not available. Please install Visual Studio Build Tools and run: npm install');
      }
      throw error;
    }
    
    const response = await client.chat.completions.create({
      model: visionModel,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: question },
            {
              type: "image_url",
              image_url: {
                url: `data:image/png;base64,${base64Image}`
              }
            }
          ]
        }
      ],
      max_tokens: 500
    });

    return response.choices[0]?.message?.content ?? 'Không thể phân tích màn hình';
  } catch (error) {
    logger.error(`Screen description failed: ${error.message}`);
    throw error;
  }
}

