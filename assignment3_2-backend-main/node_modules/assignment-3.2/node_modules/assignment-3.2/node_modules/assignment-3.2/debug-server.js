console.log('=== Starting Debug Server ===');

// Step 1: Basic modules
console.log('Step 1: Loading basic modules...');
try {
  const path = require("path");
  console.log('✅ path loaded');
  
  const https = require("https");
  console.log('✅ https loaded');
  
  const http = require("http");
  console.log('✅ http loaded');
  
  const fs = require("fs");
  console.log('✅ fs loaded');
  
  const { spawn } = require("child_process");
  console.log('✅ child_process loaded');
} catch (error) {
  console.error('❌ Error loading basic modules:', error);
  process.exit(1);
}

// Step 2: Check for SSL files
console.log('\nStep 2: Checking SSL files...');
try {
  const hasKey = fs.existsSync(path.join(__dirname, "privkey.pem"));
  const hasCert = fs.existsSync(path.join(__dirname, "fullchain.pem"));
  console.log('SSL key exists:', hasKey);
  console.log('SSL cert exists:', hasCert);
} catch (error) {
  console.error('❌ Error checking SSL files:', error);
}

// Step 3: Load dotenv
console.log('\nStep 3: Loading dotenv...');
try {
  require("dotenv").config();
  console.log('✅ dotenv loaded');
  console.log('Environment variables loaded');
} catch (error) {
  console.error('❌ Error loading dotenv:', error);
}

// Step 4: Load Express
console.log('\nStep 4: Loading Express...');
try {
  const express = require("express");
  console.log('✅ Express loaded');
} catch (error) {
  console.error('❌ Error loading Express:', error);
  process.exit(1);
}

// Step 5: Load other dependencies
console.log('\nStep 5: Loading other dependencies...');
try {
  const logger = require("morgan");
  console.log('✅ morgan loaded');
  
  const session = require("client-sessions");
  console.log('✅ client-sessions loaded');
  
  const cors = require("cors");
  console.log('✅ cors loaded');
} catch (error) {
  console.error('❌ Error loading dependencies:', error);
  process.exit(1);
}

// Step 6: Load DButils
console.log('\nStep 6: Loading DButils...');
try {
  const DButils = require("./routes/utils/DButils");
  console.log('✅ DButils loaded');
} catch (error) {
  console.error('❌ Error loading DButils:', error);
  process.exit(1);
}

// Step 7: Load main.js
console.log('\nStep 7: Loading main.js...');
try {
  const app = require('./main');
  console.log('✅ main.js loaded successfully');
} catch (error) {
  console.error('❌ Error loading main.js:', error);
  process.exit(1);
}

console.log('\n=== All modules loaded successfully! ===');
console.log('Server should be ready to start...'); 