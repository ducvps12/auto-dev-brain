/**
 * Script để clean logs
 */
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const LOGS_DIR = path.join(__dirname, '..', 'logs');

async function clean() {
  try {
    console.log('🧹 Cleaning logs...');
    
    const files = await fs.readdir(LOGS_DIR);
    
    for (const file of files) {
      if (file.endsWith('.log')) {
        await fs.unlink(path.join(LOGS_DIR, file));
        console.log(`  ✓ Deleted ${file}`);
      }
    }
    
    console.log('✅ Logs cleaned successfully');
  } catch (error) {
    console.error('❌ Clean failed:', error.message);
    process.exit(1);
  }
}

clean();
