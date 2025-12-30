/**
 * Script test các endpoints
 */
const BASE_URL = 'http://localhost:3000';

async function test(name, method, path, body = null) {
  try {
    console.log(`\n🧪 Testing: ${name}`);
    console.log(`   ${method} ${path}`);
    
    const options = {
      method,
      headers: { 'Content-Type': 'application/json' }
    };
    
    if (body) {
      options.body = JSON.stringify(body);
    }
    
    const response = await fetch(`${BASE_URL}${path}`, options);
    const data = await response.json();
    
    console.log(`   Status: ${response.status}`);
    console.log(`   Response:`, JSON.stringify(data, null, 2).slice(0, 200));
    
    return { success: response.ok, data };
  } catch (error) {
    console.error(`   ❌ Error: ${error.message}`);
    return { success: false, error: error.message };
  }
}

async function runTests() {
  console.log('🚀 Starting endpoint tests...\n');
  console.log('Make sure server is running on port 3000!\n');
  
  // Test 1: Health check
  await test('Health Check', 'GET', '/health');
  
  // Test 2: Get memory
  await test('Get Memory', 'GET', '/memory');
  
  // Test 3: Init memory
  await test('Init Memory', 'POST', '/memory/init', {
    project: 'Test Project',
    goals: ['Goal 1', 'Goal 2'],
    rules: ['Rule 1', 'Rule 2']
  });
  
  // Test 4: Get history
  await test('Get History', 'GET', '/history');
  
  // Test 5: Debug
  await test('Debug Info', 'GET', '/debug');
  
  // Test 6: Next prompt (sẽ gọi LLM)
  console.log('\n⚠️  Skipping LLM tests (requires API key)');
  // await test('Next Prompt', 'POST', '/mcp/next-prompt', {
  //   project: 'Test Project',
  //   kiroSummary: 'Test summary'
  // });
  
  console.log('\n✅ Tests completed!');
}

runTests();
