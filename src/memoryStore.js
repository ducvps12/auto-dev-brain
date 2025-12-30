/**
 * Memory Store - Safe JSON read/write với error handling
 * Quản lý memory.json chứa project info và history
 */
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import logger from "./utils/logger.js";
import { MEMORY_CONFIG } from "../config/constants.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_PATH = path.join(__dirname, "..", "data");
const MEMORY_FILE = path.join(DATA_PATH, "memory.json");
const BACKUP_FILE = path.join(DATA_PATH, "memory.backup.json");

/**
 * Khởi tạo file memory.json nếu chưa tồn tại
 */
async function ensureFile() {
  try {
    await fs.mkdir(DATA_PATH, { recursive: true });
    await fs.access(MEMORY_FILE);
  } catch {
    logger.info("Khởi tạo memory.json mới");
    const initial = {
      project: "Unnamed Project",
      goals: [],
      rules: [],
      history: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    await fs.writeFile(MEMORY_FILE, JSON.stringify(initial, null, 2), "utf8");
  }
}

/**
 * Load memory từ file với error recovery
 */
export async function loadMemory() {
  await ensureFile();
  
  try {
    const raw = await fs.readFile(MEMORY_FILE, "utf8");
    const data = JSON.parse(raw);
    
    // Validate structure
    if (!data.history) data.history = [];
    if (!data.goals) data.goals = [];
    if (!data.rules) data.rules = [];
    
    return data;
  } catch (error) {
    logger.error(`Lỗi đọc memory.json: ${error.message}`);
    
    // Thử restore từ backup
    try {
      logger.info("Thử restore từ backup...");
      const backupRaw = await fs.readFile(BACKUP_FILE, "utf8");
      const backupData = JSON.parse(backupRaw);
      
      // Restore backup thành file chính
      await fs.writeFile(MEMORY_FILE, JSON.stringify(backupData, null, 2), "utf8");
      logger.info("Restore từ backup thành công");
      
      return backupData;
    } catch (backupError) {
      logger.error(`Không thể restore từ backup: ${backupError.message}`);
      
      // Tạo mới nếu không có backup
      const fresh = {
        project: "Unnamed Project",
        goals: [],
        rules: [],
        history: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      await fs.writeFile(MEMORY_FILE, JSON.stringify(fresh, null, 2), "utf8");
      return fresh;
    }
  }
}

/**
 * Save memory với backup tự động
 */
export async function saveMemory(mem) {
  try {
    mem.updatedAt = new Date().toISOString();
    
    // Backup file cũ trước khi ghi
    if (MEMORY_CONFIG.BACKUP_ENABLED) {
      try {
        await fs.copyFile(MEMORY_FILE, BACKUP_FILE);
      } catch {
        // Ignore nếu file chưa tồn tại
      }
    }
    
    // Trim history nếu quá dài
    if (mem.history && mem.history.length > MEMORY_CONFIG.MAX_HISTORY_LENGTH) {
      logger.info(`Trimming history từ ${mem.history.length} xuống ${MEMORY_CONFIG.MAX_HISTORY_LENGTH}`);
      mem.history = mem.history.slice(-MEMORY_CONFIG.MAX_HISTORY_LENGTH);
    }
    
    await fs.writeFile(MEMORY_FILE, JSON.stringify(mem, null, 2), "utf8");
    logger.debug("Memory saved successfully");
  } catch (error) {
    logger.error(`Lỗi ghi memory.json: ${error.message}`);
    throw error;
  }
}

/**
 * Thêm entry mới vào history
 */
export async function addHistoryEntry(entry) {
  const mem = await loadMemory();
  if (!Array.isArray(mem.history)) mem.history = [];
  mem.history.push(entry);
  await saveMemory(mem);
  logger.info(`Added history entry: ${entry.id}`);
  return entry;
}

/**
 * Update history entry theo ID
 */
export async function updateHistoryEntry(id, patch) {
  const mem = await loadMemory();
  const idx = (mem.history || []).findIndex(h => h.id === id);
  
  if (idx === -1) {
    logger.warn(`History entry not found: ${id}`);
    return null;
  }
  
  mem.history[idx] = { ...mem.history[idx], ...patch };
  await saveMemory(mem);
  logger.info(`Updated history entry: ${id}`);
  return mem.history[idx];
}

/**
 * Reset memory về trạng thái ban đầu
 */
export async function resetMemory() {
  const fresh = {
    project: "Unnamed Project",
    goals: [],
    rules: [],
    history: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  await saveMemory(fresh);
  logger.info("Memory reset to initial state");
  return fresh;
}
