import { REST, Routes } from 'discord.js';
import dotenv from 'dotenv';
import { readdirSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TOKEN = process.env.DISCORD_TOKEN;
const CLIENT_ID = process.env.DISCORD_CLIENT_ID;
const GUILD_ID = process.env.GUILD_ID;

/**
 * Register all slash commands for the guild
 * @param {Client} client - Discord client instance
 */
export const registerCommands = async (client) => {
  try {
    console.log('🔄 Registering slash commands...');

    const commands = [];
    const commandsPath = path.join(__dirname, '../commands');
    const commandFiles = readdirSync(commandsPath).filter(file => file.endsWith('.js'));

    // Load all command files
    for (const file of commandFiles) {
      const filePath = path.join(commandsPath, file);
      const command = await import(`file://${filePath}`);
      if (command.data) {
        commands.push(command.data.toJSON());
        client.commands.set(command.data.name, command);
        console.log(`  ✓ Loaded: ${command.data.name}`);
      }
    }

    // Register commands with Discord
    const rest = new REST({ version: '10' }).setToken(TOKEN);

    const data = await rest.put(
      Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
      { body: commands }
    );

    console.log(`✓ Successfully registered ${data.length} slash commands.`);
  } catch (error) {
    console.error('❌ Error registering commands:', error);
  }
};

/**
 * Load interaction handlers (button clicks, modal submissions, etc.)
 * @param {Client} client - Discord client instance
 */
export const loadHandlers = async (client) => {
  try {
    console.log('🔄 Loading interaction handlers...');

    const handlersPath = path.join(__dirname, '.');
    const handlerFiles = readdirSync(handlersPath).filter(file => file.endsWith('.js') && file !== 'commandHandler.js');

    for (const file of handlerFiles) {
      const filePath = path.join(handlersPath, file);
      const handler = await import(`file://${filePath}`);
      if (handler.name) {
        client.handlers.set(handler.name, handler);
        console.log(`  ✓ Loaded: ${handler.name}`);
      }
    }

    console.log(`✓ Successfully loaded ${handlerFiles.length} handlers.`);
  } catch (error) {
    console.error('❌ Error loading handlers:', error);
  }
};

/**
 * Handle slash command interactions
 * @param {Interaction} interaction
 */
export const handleCommand = async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const command = interaction.client.commands.get(interaction.commandName);

  if (!command) {
    console.error(`No command matching ${interaction.commandName} was found.`);
    return;
  }

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error(`Error executing command ${interaction.commandName}:`, error);
    const errorMessage = {
      content: '❌ There was an error while executing this command.',
      ephemeral: true,
    };

    if (interaction.replied || interaction.deferred) {
      await interaction.followUp(errorMessage);
    } else {
      await interaction.reply(errorMessage);
    }
  }
};

/**
 * Handle button interactions
 * @param {Interaction} interaction
 */
export const handleButton = async (interaction) => {
  if (!interaction.isButton()) return;

  try {
    const customId = interaction.customId;
    let handler = null;
    let args = [];

    // Handle buyNow button
    if (customId.startsWith('buyNow_')) {
      handler = interaction.client.handlers.get('button_buy_now');
      args = [customId.substring('buyNow_'.length)];
    }
    // Handle checkAvailability button
    else if (customId.startsWith('checkAvailability_')) {
      handler = interaction.client.handlers.get('button_check_availability');
      args = [customId.substring('checkAvailability_'.length)];
    }
    // Handle other buttons (closeTicket, openTicket)
    else {
      const [handlerType, ...restArgs] = customId.split(':');
      handler = interaction.client.handlers.get(`button_${handlerType}`);
      args = restArgs;
    }

    if (handler && handler.handle) {
      await handler.handle(interaction, ...args);
    } else {
      console.warn(`No handler found for button: ${customId}`);
    }
  } catch (error) {
    console.error('Error handling button interaction:', error);
    if (!interaction.replied) {
      await interaction.reply({
        content: '❌ An error occurred.',
        ephemeral: true,
      });
    }
  }
};

/**
 * Handle modal submissions
 * @param {Interaction} interaction
 */
export const handleModal = async (interaction) => {
  if (!interaction.isModalSubmit()) return;

  console.log(`📋 [MODAL START] Modal submitted with customId: ${interaction.customId}`);

  try {
    const parts = interaction.customId.split(':');
    const [handlerName, ...args] = parts;
    
    console.log(`🔍 [MODAL PARSE] HandlerName: '${handlerName}', Args: [${args.join(', ')}]`);
    
    const handler = interaction.client.handlers.get(handlerName);
    
    console.log(`🔎 [MODAL HANDLER] Looking for '${handlerName}' - Found: ${!!handler}`);

    if (handler && handler.handle) {
      console.log(`✅ [MODAL EXECUTE] Executing handler for ${handlerName}`);
      await handler.handle(interaction, ...args);
    } else {
      console.error(`❌ [MODAL ERROR] No handler found for ${handlerName}`);
      if (!interaction.replied && !interaction.deferred) {
        await interaction.reply({
          content: '❌ Handler not found for this modal.',
          ephemeral: true,
        });
      }
    }
  } catch (error) {
    console.error('❌ [MODAL EXCEPTION] Error handling modal submission:', error);
    if (!interaction.replied && !interaction.deferred) {
      await interaction.reply({
        content: '❌ An error occurred while processing your submission.',
        ephemeral: true,
      });
    }
  }
};
