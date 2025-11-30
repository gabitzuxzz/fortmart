import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { requireAuth } from '../middleware/auth.js';
import { renderSettingsPage } from '../views/settings.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const configPath = path.join(__dirname, '../../..', 'config', 'config.json');

import fs from 'fs/promises';

const router = express.Router();

/**
 * Load settings from config
 */
const loadSettings = async () => {
  try {
    const data = await fs.readFile(configPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading settings:', error);
    return {};
  }
};

/**
 * Save settings to config
 */
const saveSettings = async (settings) => {
  try {
    await fs.writeFile(configPath, JSON.stringify(settings, null, 2));
    return true;
  } catch (error) {
    console.error('Error saving settings:', error);
    throw error;
  }
};

/**
 * Display settings page
 */
router.get('/', requireAuth, async (req, res) => {
  try {
    const client = req.app.locals.client;
    if (!client) {
      return res.status(500).send('❌ Discord bot not connected');
    }

    const settings = await loadSettings();

    // Get all categories and channels
    const guilds = Array.from(client.guilds.cache.values()).map(guild => ({
      id: guild.id,
      name: guild.name,
      categories: guild.channels.cache
        .filter(ch => ch.type === 4) // Categories
        .map(ch => ({
          id: ch.id,
          name: ch.name
        })),
      channels: guild.channels.cache
        .filter(ch => ch.type === 0) // Text channels
        .map(ch => ({
          id: ch.id,
          name: ch.name
        })),
      roles: guild.roles.cache.map(r => ({
        id: r.id,
        name: r.name,
        color: r.color
      }))
    }));

    const html = renderSettingsPage(settings, guilds);
    res.send(html);
  } catch (error) {
    console.error('Error loading settings:', error);
    res.status(500).send('❌ Error loading settings');
  }
});

/**
 * Update settings
 */
router.post('/update', requireAuth, async (req, res) => {
  try {
    const { 
      guildId, 
      staffRoleId, 
      ticketCategoryId, 
      ticketLogChannelId, 
      supportPanelChannelId,
      buyNowCategory,
      buyNowLogChannel
    } = req.body;

    const settings = {
      guildId: guildId || '',
      staffRoleId: staffRoleId || '',
      ticketCategoryId: ticketCategoryId || '',
      ticketLogChannelId: ticketLogChannelId || '',
      supportPanelChannelId: supportPanelChannelId || '',
      buyNowCategory: buyNowCategory || '',
      buyNowLogChannel: buyNowLogChannel || ''
    };

    await saveSettings(settings);

    // Redirect back with success message
    res.redirect('/settings?success=1');
  } catch (error) {
    console.error('Error updating settings:', error);
    res.redirect('/settings?error=' + encodeURIComponent(error.message));
  }
});

export default router;
