/**
 * Script kiểm tra setup hoàn chỉnh
 */
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.join(__dirname, '..');

const checks = [];

async function check(name, fn) {
  try {
    await fn();
    checks.push({ name, status: '✅', message: 'OK' });
  } catch (error) {
    checks.push({ name, status: '❌', message: error.message });
  }
}

async function verifySetup() {
  console.log('🔍 Verifying auto-dev-brain setup...\n');

  // Check 1: package.json exists
  await check('package.json exists', async () => {
    await fs.access(path.join(ROOT, 'package.json'));
  });

  // Check 2: .env exists
  await check('.env file exists', async () => {
    await fs.access(path.join(ROOT, '.env'));
  });

  // Check 3: .env has MEGALLM_API_KEY
  await check('.env has MEGALLM_API_KEY', async () => {
    const env = await fs.readFile(path.join(ROOT, '.env'), 'utf8');
    if (!env.includes('MEGALLM_API_KEY=') || env.includes('your_megallm_api_key_here')) {
      throw new Error('MEGALLM_API_KEY chưa được cấu hình');
    }
  });

  // Check 4: node_modules exists
  await check('node_modules installed', async () => {
    await fs.access(path.join(ROOT, 'node_modules'));
  });

  // Check 5: Required dependencies
  await check('winston installed', async () => {
    await fs.access(path.join(ROOT, 'node_modules', 'winston'));
  });

  await check('express installed', async () => {
    await fs.access(path.join(ROOT, 'node_modules', 'express'));
  });

  await check('openai installed', async () => {
    await fs.access(path.join(ROOT, 'node_modules', 'openai'));
  });

  // Check 6: Directory structure
  await check('src/ directory exists', async () => {
    await fs.access(path.join(ROOT, 'src'));
  });

  await check('data/ directory exists', async () => {
    await fs.access(path.join(ROOT, 'data'));
  });

  await check('logs/ directory exists', async () => {
    await fs.access(path.join(ROOT, 'logs'));
  });

  await check('config/ directory exists', async () => {
    await fs.access(path.join(ROOT, 'config'));
  });

  await check('scripts/ directory exists', async () => {
    await fs.access(path.join(ROOT, 'scripts'));
  });

  // Check 7: Core files
  await check('src/index.js exists', async () => {
    await fs.access(path.join(ROOT, 'src', 'index.js'));
  });

  await check('src/llmClient.js exists', async () => {
    await fs.access(path.join(ROOT, 'src', 'llmClient.js'));
  });

  await check('src/memoryStore.js exists', async () => {
    await fs.access(path.join(ROOT, 'src', 'memoryStore.js'));
  });

  await check('src/promptBuilder.js exists', async () => {
    await fs.access(path.join(ROOT, 'src', 'promptBuilder.js'));
  });

  // Check 8: Utils
  await check('src/utils/logger.js exists', async () => {
    await fs.access(path.join(ROOT, 'src', 'utils', 'logger.js'));
  });

  await check('src/utils/validator.js exists', async () => {
    await fs.access(path.join(ROOT, 'src', 'utils', 'validator.js'));
  });

  await check('src/utils/helpers.js exists', async () => {
    await fs.access(path.join(ROOT, 'src', 'utils', 'helpers.js'));
  });

  // Check 9: Config
  await check('config/constants.js exists', async () => {
    await fs.access(path.join(ROOT, 'config', 'constants.js'));
  });

  // Check 10: Memory
  await check('data/memory.json exists', async () => {
    await fs.access(path.join(ROOT, 'data', 'memory.json'));
  });

  await check('data/memory.json is valid JSON', async () => {
    const content = await fs.readFile(path.join(ROOT, 'data', 'memory.json'), 'utf8');
    JSON.parse(content);
  });

  // Check 11: Documentation
  await check('README.md exists', async () => {
    await fs.access(path.join(ROOT, 'README.md'));
  });

  await check('INSTALL.md exists', async () => {
    await fs.access(path.join(ROOT, 'INSTALL.md'));
  });

  await check('.env.example exists', async () => {
    await fs.access(path.join(ROOT, '.env.example'));
  });

  // Print results
  console.log('═══════════════════════════════════════════════════════\n');
  
  checks.forEach(({ name, status, message }) => {
    console.log(`${status} ${name}`);
    if (status === '❌') {
      console.log(`   → ${message}`);
    }
  });

  console.log('\n═══════════════════════════════════════════════════════');

  const passed = checks.filter(c => c.status === '✅').length;
  const failed = checks.filter(c => c.status === '❌').length;
  const total = checks.length;

  console.log(`\n📊 Results: ${passed}/${total} checks passed`);

  if (failed > 0) {
    console.log(`\n⚠️  ${failed} check(s) failed. Please fix before running server.`);
    console.log('\nCommon fixes:');
    console.log('  - Run: npm install');
    console.log('  - Copy .env.example to .env');
    console.log('  - Configure MEGALLM_API_KEY in .env');
    process.exit(1);
  } else {
    console.log('\n✅ All checks passed! Ready to run server.');
    console.log('\nNext steps:');
    console.log('  1. npm run dev     → Start development server');
    console.log('  2. npm run test    → Test endpoints');
    console.log('  3. Read README.md  → Learn how to use');
  }
}

verifySetup().catch(error => {
  console.error('❌ Verification failed:', error.message);
  process.exit(1);
});
