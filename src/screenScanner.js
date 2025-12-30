/**
 * Screen Scanner - Chụp màn hình và xử lý
 */
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import logger from './utils/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SCREENSHOTS_DIR = path.join(__dirname, '..', 'data', 'screenshots');

// Optional import screenshot-desktop - chỉ load nếu có
let screenshot = null;
let screenshotLoaded = false;

// Try to load screenshot-desktop
(async () => {
  try {
    const screenshotModule = await import('screenshot-desktop');
    screenshot = screenshotModule.default;
    screenshotLoaded = true;
    logger.info('screenshot-desktop loaded successfully');
  } catch (error) {
    screenshotLoaded = false;
    logger.warn('screenshot-desktop not available - screen capture features will be disabled');
    logger.warn('To enable: Install Visual Studio Build Tools and run: npm install');
  }
})();

/**
 * Đảm bảo thư mục screenshots tồn tại
 */
async function ensureScreenshotsDir() {
  try {
    await fs.mkdir(SCREENSHOTS_DIR, { recursive: true });
  } catch (error) {
    logger.error(`Failed to create screenshots directory: ${error.message}`);
  }
}

/**
 * Chụp màn hình và lưu file
 * @returns {Promise<string>} Đường dẫn đến file ảnh
 */
export async function captureScreen() {
  if (!screenshotLoaded || !screenshot) {
    logger.warn('screenshot-desktop not available - screen capture skipped');
    throw new Error('screenshot-desktop not available');
  }
  try {
    await ensureScreenshotsDir();
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `screen-${timestamp}.png`;
    const filepath = path.join(SCREENSHOTS_DIR, filename);
    
    logger.info('Capturing screen...');
    const img = await screenshot({ screen: 0 });
    
    await fs.writeFile(filepath, img);
    logger.info(`Screen captured: ${filename}`);
    
    return filepath;
  } catch (error) {
    logger.error(`Failed to capture screen: ${error.message}`);
    throw error;
  }
}

/**
 * Chụp màn hình và trả về buffer (base64)
 * @returns {Promise<Buffer>} Image buffer
 */
export async function captureScreenBuffer() {
  if (!screenshotLoaded || !screenshot) {
    logger.warn('screenshot-desktop not available - screen capture skipped');
    throw new Error('screenshot-desktop not available');
  }
  try {
    logger.info('Capturing screen (buffer)...');
    const img = await screenshot({ screen: 0 });
    return img;
  } catch (error) {
    logger.error(`Failed to capture screen buffer: ${error.message}`);
    throw error;
  }
}

/**
 * Chụp màn hình và convert sang base64
 * @returns {Promise<string>} Base64 encoded image
 */
export async function captureScreenBase64() {
  try {
    const buffer = await captureScreenBuffer();
    return buffer.toString('base64');
  } catch (error) {
    logger.error(`Failed to capture screen base64: ${error.message}`);
    throw error;
  }
}

/**
 * Xóa các screenshot cũ (giữ lại 10 file mới nhất)
 */
export async function cleanOldScreenshots() {
  try {
    const files = await fs.readdir(SCREENSHOTS_DIR);
    const screenshotFiles = files
      .filter(f => f.startsWith('screen-') && f.endsWith('.png'))
      .map(f => ({
        name: f,
        path: path.join(SCREENSHOTS_DIR, f)
      }));
    
    // Sắp xếp theo thời gian (mới nhất trước)
    screenshotFiles.sort((a, b) => b.name.localeCompare(a.name));
    
    // Xóa các file cũ (giữ lại 10 file mới nhất)
    if (screenshotFiles.length > 10) {
      const toDelete = screenshotFiles.slice(10);
      for (const file of toDelete) {
        await fs.unlink(file.path);
        logger.debug(`Deleted old screenshot: ${file.name}`);
      }
      logger.info(`Cleaned ${toDelete.length} old screenshots`);
    }
  } catch (error) {
    logger.error(`Failed to clean old screenshots: ${error.message}`);
  }
}

