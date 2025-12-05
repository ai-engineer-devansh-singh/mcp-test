/**
 * Test suite for hello-world
 */

import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let testsPassed = 0;
let testsFailed = 0;

function log(message, isError = false) {
  console.log(`${isError ? '❌' : '✅'} ${message}`);
}

async function testMCPServer() {
  return new Promise((resolve, reject) => {
    const serverPath = join(__dirname, '../build/index.js');
    const server = spawn('node', [serverPath]);

    let responseData = '';
    let errorData = '';

    // Test: List Tools
    const listToolsRequest = {
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/list',
      params: {}
    };

    server.stdout.on('data', (data) => {
      responseData += data.toString();
    });

    server.stderr.on('data', (data) => {
      errorData += data.toString();
    });

    // Send test request
    setTimeout(() => {
      server.stdin.write(JSON.stringify(listToolsRequest) + '\n');
    }, 500);

    setTimeout(() => {
      server.kill();
      
      if (responseData.includes('tools')) {
        log('Server responds to tools/list request');
        testsPassed++;
      } else {
        log('Server did not respond correctly to tools/list', true);
        testsFailed++;
      }

      if (errorData.includes('running on stdio')) {
        log('Server starts successfully');
        testsPassed++;
      } else {
        log('Server failed to start', true);
        testsFailed++;
      }

      console.log(`\n📊 Test Results: ${testsPassed} passed, ${testsFailed} failed`);
      
      if (testsFailed === 0) {
        resolve();
      } else {
        reject(new Error('Some tests failed'));
      }
    }, 2000);
  });
}

// Run tests
console.log('🧪 Running MCP Server Tests...\n');
testMCPServer()
  .then(() => {
    console.log('\n✅ All tests passed!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Tests failed:', error.message);
    process.exit(1);
  });

