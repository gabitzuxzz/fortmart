import client from './src/bot/client.js';
import { registerCommands, loadHandlers, handleCommand, handleButton, handleModal } from './src/bot/handlers/commandHandler.js';
import { initializeStats } from './src/bot/tickets.js';
import JsonManager from './src/utils/jsonManager.js';
import createPanelApp from './src/panel/server.js';
import dotenv from 'dotenv';

dotenv.config();

const TOKEN = process.env.DISCORD_TOKEN;
const PANEL_PORT = process.env.PANEL_PORT || 3000;

/**
 * Main bot startup function
 */
const main = async () => {
  try {
    // Initialize data files
    console.log('📁 Initializing data files...');
    await initializeStats();
    await JsonManager.initialize('data/products.json', []);
    await JsonManager.initialize('config/config.json', {});

    // Setup Discord bot events
    client.on('ready', async () => {
      console.log(`✅ Bot logged in as ${client.user.tag}`);

      // Register commands
      await registerCommands(client);

      // Load handlers
      await loadHandlers(client);

      console.log('🚀 FortMart bot is ready!');
    });

    client.on('interactionCreate', async (interaction) => {
      console.log(`\n[INTERACTION] Received: type=${interaction.type}, customId=${interaction.customId || 'N/A'}, isChatInputCommand=${interaction.isChatInputCommand?.()}, isButton=${interaction.isButton?.()}, isModalSubmit=${interaction.isModalSubmit?.()}`);
      
      await handleCommand(interaction);
      await handleButton(interaction);
      await handleModal(interaction);
    });

    // Start web admin panel
    createPanelApp(PANEL_PORT, client);

    // Login to Discord
    console.log('🔐 Logging into Discord...');
    await client.login(TOKEN);
  } catch (error) {
    console.error('❌ Fatal error:', error);
    process.exit(1);
  }
};

main();
