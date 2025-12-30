/**
 * Script để reset memory về trạng thái ban đầu
 */
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MEMORY_FILE = path.join(__dirname, '..', 'data', 'memory.json');

async function resetMemory() {
  try {
    console.log('🔄 Resetting memory...');
    
    const fresh = {
      project: "Unnamed Project",
      goals: [],
      rules: [],
      history: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    await fs.writeFile(MEMORY_FILE, JSON.stringify(fresh, null, 2), 'utf8');
    
    console.log('✅ Memory reset successfully');
    console.log(JSON.stringify(fresh, null, 2));
  } catch (error) {
    console.error('❌ Reset failed:', error.message);
    process.exit(1);
  }
}

resetMemory();
