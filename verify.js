#!/usr/bin/env node

/**
 * FortMart Quick Start Verification Script
 * Checks if all files are present and npm dependencies are installed
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const requiredFiles = [
  'index.js',
  'package.json',
  '.env.example',
  'README.md',
  'SETUP.md',
  'config/config.json',
  'data/products.json',
  'data/stats.json',
  'src/bot/client.js',
  'src/bot/tickets.js',
  'src/bot/products.js',
  'src/bot/logging.js',
  'src/bot/handlers/commandHandler.js',
  'src/bot/handlers/buttonOpenTicket.js',
  'src/bot/handlers/buttonBuyNow.js',
  'src/bot/handlers/buttonCheckAvailability.js',
  'src/bot/handlers/buttonCloseTicket.js',
  'src/bot/handlers/modalCreateTicket.js',
  'src/bot/handlers/modalPurchaseRequest.js',
  'src/bot/commands/setupTickets.js',
  'src/bot/commands/addProduct.js',
  'src/bot/commands/editProduct.js',
  'src/bot/commands/postProduct.js',
  'src/bot/commands/setStock.js',
  'src/bot/commands/toggleStatus.js',
  'src/bot/commands/listProducts.js',
  'src/bot/commands/deleteProduct.js',
  'src/bot/commands/salesStats.js',
  'src/panel/server.js',
  'src/panel/middleware/auth.js',
  'src/panel/routes/auth.js',
  'src/panel/routes/dashboard.js',
  'src/panel/routes/products.js',
  'src/panel/views/layout.js',
  'src/panel/views/dashboard.js',
  'src/panel/views/products.js',
  'src/utils/jsonManager.js',
];

async function checkFiles() {
  console.log('🔍 FortMart Project Verification\n');

  let allFilesExist = true;

  for (const file of requiredFiles) {
    const filePath = path.join(__dirname, file);
    try {
      await fs.access(filePath);
      console.log(`✅ ${file}`);
    } catch {
      console.log(`❌ ${file} - MISSING`);
      allFilesExist = false;
    }
  }

  console.log('\n' + '='.repeat(50));

  if (allFilesExist) {
    console.log('✅ All files are present!\n');
  } else {
    console.log('❌ Some files are missing!\n');
    process.exit(1);
  }

  // Check environment file
  console.log('🔐 Checking environment setup...\n');
  try {
    await fs.access(path.join(__dirname, '.env'));
    console.log('✅ .env file found');
  } catch {
    console.log('⚠️  .env file not found');
    console.log('   Run: cp .env.example .env');
    console.log('   Then edit .env with your Discord bot credentials\n');
  }

  // Check node_modules
  try {
    await fs.access(path.join(__dirname, 'node_modules'));
    console.log('✅ node_modules directory found');
  } catch {
    console.log('❌ node_modules not found');
    console.log('   Run: npm install\n');
    process.exit(1);
  }

  console.log('\n' + '='.repeat(50));
  console.log('\n🚀 Project Setup Complete!\n');
  console.log('Next steps:');
  console.log('1. Copy .env.example to .env');
  console.log('2. Edit .env with your Discord bot credentials');
  console.log('3. Run: npm start\n');
  console.log('📖 See README.md and SETUP.md for detailed instructions\n');
}

checkFiles().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
