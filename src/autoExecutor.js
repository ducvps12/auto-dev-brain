/**
 * Auto Executor - Tự động thực hiện hành động trên màn hình
 */
import logger from './utils/logger.js';
import { sleep } from './utils/helpers.js';

// Optional import robotjs - chỉ load nếu có
let robot = null;
let robotjsLoaded = false;

// Try to load robotjs
(async () => {
  try {
    const robotjsModule = await import('robotjs');
    robot = robotjsModule.default;
    // Cấu hình robotjs
    robot.setMouseDelay(2);
    robot.setKeyboardDelay(10);
    robotjsLoaded = true;
    logger.info('robotjs loaded successfully');
  } catch (error) {
    robotjsLoaded = false;
    logger.warn('robotjs not available - screen automation features will be disabled');
    logger.warn('To enable: Install Visual Studio Build Tools and run: npm install');
  }
})();

/**
 * Click vào một vị trí trên màn hình
 * @param {number} x - Tọa độ X
 * @param {number} y - Tọa độ Y
 */
export function clickAt(x, y) {
  if (!robotjsLoaded || !robot) {
    logger.warn('robotjs not available - click action skipped');
    return false;
  }
  try {
    logger.info(`Clicking at (${x}, ${y})`);
    robot.moveMouse(x, y);
    robot.mouseClick();
    return true;
  } catch (error) {
    logger.error(`Click failed: ${error.message}`);
    return false;
  }
}

/**
 * Click vào một vị trí với double click
 */
export function doubleClickAt(x, y) {
  if (!robotjsLoaded || !robot) {
    logger.warn('robotjs not available - double click action skipped');
    return false;
  }
  try {
    logger.info(`Double clicking at (${x}, ${y})`);
    robot.moveMouse(x, y);
    robot.mouseClick('left', true); // double click
    return true;
  } catch (error) {
    logger.error(`Double click failed: ${error.message}`);
    return false;
  }
}

/**
 * Gõ text
 * @param {string} text - Text cần gõ
 * @param {number} delay - Delay giữa các ký tự (ms)
 */
export function typeText(text, delay = 50) {
  if (!robotjsLoaded || !robot) {
    logger.warn('robotjs not available - type text action skipped');
    return false;
  }
  try {
    logger.info(`Typing: ${text.substring(0, 50)}...`);
    robot.typeString(text, delay);
    return true;
  } catch (error) {
    logger.error(`Type text failed: ${error.message}`);
    return false;
  }
}

/**
 * Gõ phím đặc biệt
 * @param {string} key - Tên phím (ví dụ: 'enter', 'tab', 'escape')
 */
export function pressKey(key) {
  if (!robotjsLoaded || !robot) {
    logger.warn('robotjs not available - press key action skipped');
    return false;
  }
  try {
    logger.info(`Pressing key: ${key}`);
    robot.keyTap(key);
    return true;
  } catch (error) {
    logger.error(`Press key failed: ${error.message}`);
    return false;
  }
}

/**
 * Gõ tổ hợp phím
 * @param {string} key1 - Phím đầu tiên
 * @param {string} key2 - Phím thứ hai
 */
export function pressKeyCombo(key1, key2) {
  if (!robotjsLoaded || !robot) {
    logger.warn('robotjs not available - press key combo action skipped');
    return false;
  }
  try {
    logger.info(`Pressing combo: ${key1} + ${key2}`);
    robot.keyTap(key2, key1);
    return true;
  } catch (error) {
    logger.error(`Press key combo failed: ${error.message}`);
    return false;
  }
}

/**
 * Di chuyển chuột
 */
export function moveMouse(x, y) {
  if (!robotjsLoaded || !robot) {
    logger.warn('robotjs not available - move mouse action skipped');
    return false;
  }
  try {
    robot.moveMouse(x, y);
    return true;
  } catch (error) {
    logger.error(`Move mouse failed: ${error.message}`);
    return false;
  }
}

/**
 * Scroll chuột
 */
export function scrollMouse(x, y) {
  if (!robotjsLoaded || !robot) {
    logger.warn('robotjs not available - scroll mouse action skipped');
    return false;
  }
  try {
    logger.info(`Scrolling: x=${x}, y=${y}`);
    robot.scrollMouse(x, y);
    return true;
  } catch (error) {
    logger.error(`Scroll mouse failed: ${error.message}`);
    return false;
  }
}

/**
 * Thực hiện một hành động từ vision analysis
 * @param {Object} action - Action object từ vision
 * @returns {Promise<boolean>} Success status
 */
export async function executeAction(action) {
  try {
    const { type, target, text, x, y, duration, key, key1, key2, reason } = action;
    
    logger.info(`Executing action: ${type} - ${reason || target || text || key || ''}`);

    switch (type) {
      case 'click':
        if (x !== undefined && y !== undefined) {
          return clickAt(x, y);
        } else if (target) {
          // Nếu chỉ có target name, cần tìm vị trí (sẽ implement sau)
          logger.warn(`Click target "${target}" requires position - not implemented yet`);
          return false;
        }
        break;

      case 'doubleClick':
        if (x !== undefined && y !== undefined) {
          return doubleClickAt(x, y);
        }
        break;

      case 'type':
        if (text) {
          return typeText(text);
        }
        break;

      case 'key':
        if (key) {
          return pressKey(key);
        }
        break;

      case 'keyCombo':
        if (key1 && key2) {
          return pressKeyCombo(key1, key2);
        }
        break;

      case 'wait':
        if (duration) {
          logger.info(`Waiting ${duration}ms...`);
          await sleep(duration);
          return true;
        }
        break;

      case 'scroll':
        if (x !== undefined && y !== undefined) {
          return scrollMouse(x, y);
        }
        break;

      default:
        logger.warn(`Unknown action type: ${type}`);
        return false;
    }

    return false;
  } catch (error) {
    logger.error(`Execute action failed: ${error.message}`);
    return false;
  }
}

/**
 * Thực hiện một chuỗi hành động
 * @param {Array} actions - Mảng các action objects
 * @returns {Promise<{success: number, failed: number, results: Array}>}
 */
export async function executeActions(actions) {
  const results = [];
  let success = 0;
  let failed = 0;

  for (const action of actions) {
    const result = await executeAction(action);
    results.push({ action, success: result });
    
    if (result) {
      success++;
    } else {
      failed++;
    }

    // Delay giữa các hành động
    await sleep(500);
  }

  return { success, failed, results };
}

/**
 * Tìm vị trí của text trên màn hình (OCR - sẽ implement sau)
 * @param {string} text - Text cần tìm
 * @returns {Promise<{x: number, y: number} | null>}
 */
export async function findTextPosition(text) {
  // TODO: Implement OCR để tìm vị trí text
  logger.warn(`findTextPosition("${text}") - OCR not implemented yet`);
  return null;
}

