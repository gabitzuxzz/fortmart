import express from 'express';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

/**
 * Get list of servers where bot is active
 */
router.get('/', requireAuth, async (req, res) => {
  try {
    const client = req.app.locals.client;
    
    if (!client) {
      return res.status(500).send('❌ Bot client not available');
    }

    const guilds = client.guilds.cache.map(guild => ({
      id: guild.id,
      name: guild.name,
      memberCount: guild.memberCount,
      channels: guild.channels.cache
        .filter(ch => ch.isTextBased())
        .map(ch => ({
          id: ch.id,
          name: ch.name,
          type: ch.isDMBased() ? 'DM' : ch.isThread() ? 'Thread' : 'Text'
        }))
    }));

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Servers - FortMart Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body {
            background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
        }
    </style>
</head>
<body class="text-gray-100">
    <nav class="bg-gray-900 border-b border-gray-700">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <div class="flex items-center gap-8">
                    <h1 class="text-2xl font-bold text-blue-400">🛒 FortMart</h1>
                    <div class="hidden md:flex gap-4">
                        <a href="/dashboard" class="px-3 py-2 rounded hover:bg-gray-700 transition">
                            📊 Dashboard
                        </a>
                        <a href="/products" class="px-3 py-2 rounded hover:bg-gray-700 transition">
                            📦 Products
                        </a>
                        <a href="/servers" class="px-3 py-2 rounded bg-blue-600 transition">
                            🖥️ Servers
                        </a>
                    </div>
                </div>
                <a href="/logout" class="px-4 py-2 bg-red-600 hover:bg-red-700 rounded transition">
                    Logout
                </a>
            </div>
        </div>
    </nav>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 class="text-4xl font-bold mb-8">🖥️ Bot Servers</h1>
        
        <div class="grid gap-6">
            ${guilds.map(guild => `
                <div class="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
                    <div class="px-6 py-4 border-b border-gray-700 bg-gray-700">
                        <h2 class="text-2xl font-bold">${guild.name}</h2>
                        <p class="text-gray-400 text-sm mt-1">👥 ${guild.memberCount} members | ID: <code class="bg-gray-600 px-2 py-1 rounded">${guild.id}</code></p>
                    </div>
                    
                    <div class="px-6 py-4">
                        <h3 class="font-semibold mb-3 text-blue-400">📋 Text Channels:</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                            ${guild.channels.map(ch => `
                                <div class="bg-gray-700 rounded p-3 flex justify-between items-center">
                                    <div>
                                        <p class="font-mono text-sm">#${ch.name}</p>
                                        <p class="text-xs text-gray-400">ID: ${ch.id}</p>
                                    </div>
                                    <button 
                                        onclick="navigator.clipboard.writeText('${ch.id}'); alert('Copied: ${ch.id}')"
                                        class="px-2 py-1 bg-blue-600 hover:bg-blue-700 rounded text-xs transition"
                                        title="Copy Channel ID"
                                    >
                                        📋
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>

        ${guilds.length === 0 ? `
            <div class="bg-yellow-900 border border-yellow-700 rounded p-6 text-yellow-100">
                <p>⚠️ Bot is not in any servers yet. Invite it to your server first!</p>
            </div>
        ` : ''}
    </div>
</body>
</html>
    `;

    res.send(html);
  } catch (error) {
    console.error('Error fetching guilds:', error);
    res.status(500).send('❌ Error fetching servers');
  }
});

export default router;
