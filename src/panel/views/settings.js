import { getLayout, getNavbar } from './layout.js';

export const renderSettingsPage = (settings, guilds) => {
  // Build category options for Buy Now
  let buyNowCategoryOptions = '<option value="">Select a category...</option>';
  guilds.forEach(guild => {
    if (guild.categories.length > 0) {
      guild.categories.forEach(cat => {
        const isSelected = settings.buyNowCategory === cat.id ? 'selected' : '';
        buyNowCategoryOptions += `<option value="${cat.id}" ${isSelected}>${cat.name} (${guild.name})</option>`;
      });
    }
  });

  // Build channel options for Buy Now Log
  let buyNowLogOptions = '<option value="">Select a channel...</option>';
  guilds.forEach(guild => {
    guild.channels.forEach(ch => {
      const isSelected = settings.buyNowLogChannel === ch.id ? 'selected' : '';
      buyNowLogOptions += `<option value="${ch.id}" ${isSelected}>#${ch.name} (${guild.name})</option>`;
    });
  });

  // Build options for regular ticket category
  let ticketCategoryOptions = '<option value="">Select a category...</option>';
  guilds.forEach(guild => {
    guild.categories.forEach(cat => {
      const isSelected = settings.ticketCategoryId === cat.id ? 'selected' : '';
      ticketCategoryOptions += `<option value="${cat.id}" ${isSelected}>${cat.name} (${guild.name})</option>`;
    });
  });

  // Build options for ticket log channel
  let ticketLogOptions = '<option value="">Select a channel...</option>';
  guilds.forEach(guild => {
    guild.channels.forEach(ch => {
      const isSelected = settings.ticketLogChannelId === ch.id ? 'selected' : '';
      ticketLogOptions += `<option value="${ch.id}" ${isSelected}>#${ch.name} (${guild.name})</option>`;
    });
  });

  // Build options for support panel channel
  let supportPanelOptions = '<option value="">Select a channel...</option>';
  guilds.forEach(guild => {
    guild.channels.forEach(ch => {
      const isSelected = settings.supportPanelChannelId === ch.id ? 'selected' : '';
      supportPanelOptions += `<option value="${ch.id}" ${isSelected}>#${ch.name} (${guild.name})</option>`;
    });
  });

  // Build options for staff role
  let staffRoleOptions = '<option value="">Select a role...</option>';
  guilds.forEach(guild => {
    guild.roles.forEach(role => {
      if (role.name !== '@everyone') {
        const isSelected = settings.staffRoleId === role.id ? 'selected' : '';
        staffRoleOptions += `<option value="${role.id}" ${isSelected}>@${role.name} (${guild.name})</option>`;
      }
    });
  });

  const successMsg = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '').get('success') 
    ? '<div class="mb-6 p-4 bg-green-900 border border-green-700 rounded text-green-100">✅ Settings updated successfully!</div>'
    : '';

  const content = `
    ${getNavbar('settings')}
    
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 class="text-4xl font-bold mb-2">⚙️ Settings</h1>
        <p class="text-gray-400 mb-8">Configure your FortMart bot and ticket system</p>

        ${successMsg}

        <form method="POST" action="/settings/update" class="space-y-8">
            <!-- Support Tickets Section -->
            <div class="bg-gray-800 rounded-lg border border-gray-700 p-8">
                <h2 class="text-2xl font-bold mb-6 flex items-center gap-2">
                    <span>🎫</span> Support Tickets Configuration
                </h2>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-sm font-medium mb-2">Staff Role *</label>
                        <select 
                            name="staffRoleId" 
                            required
                            class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                        >
                            ${staffRoleOptions}
                        </select>
                        <p class="text-gray-500 text-xs mt-1">Role that can manage tickets</p>
                    </div>

                    <div>
                        <label class="block text-sm font-medium mb-2">Ticket Category *</label>
                        <select 
                            name="ticketCategoryId" 
                            required
                            class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                        >
                            ${ticketCategoryOptions}
                        </select>
                        <p class="text-gray-500 text-xs mt-1">Category where tickets are created</p>
                    </div>

                    <div>
                        <label class="block text-sm font-medium mb-2">Ticket Log Channel *</label>
                        <select 
                            name="ticketLogChannelId" 
                            required
                            class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                        >
                            ${ticketLogOptions}
                        </select>
                        <p class="text-gray-500 text-xs mt-1">Channel for ticket logs and transcripts</p>
                    </div>

                    <div>
                        <label class="block text-sm font-medium mb-2">Support Panel Channel *</label>
                        <select 
                            name="supportPanelChannelId" 
                            required
                            class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                        >
                            ${supportPanelOptions}
                        </select>
                        <p class="text-gray-500 text-xs mt-1">Channel with support panel embed</p>
                    </div>
                </div>
            </div>

            <!-- Buy Now Tickets Section -->
            <div class="bg-gray-800 rounded-lg border border-gray-700 p-8">
                <h2 class="text-2xl font-bold mb-6 flex items-center gap-2">
                    <span>🛒</span> Buy Now Tickets Configuration
                </h2>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-sm font-medium mb-2">Buy Now Category *</label>
                        <select 
                            name="buyNowCategory" 
                            required
                            class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                        >
                            ${buyNowCategoryOptions}
                        </select>
                        <p class="text-gray-500 text-xs mt-1">Category where buy now tickets are created</p>
                    </div>

                    <div>
                        <label class="block text-sm font-medium mb-2">Buy Now Log Channel *</label>
                        <select 
                            name="buyNowLogChannel" 
                            required
                            class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                        >
                            ${buyNowLogOptions}
                        </select>
                        <p class="text-gray-500 text-xs mt-1">Channel for buy now logs and transcripts</p>
                    </div>
                </div>

                <div class="mt-6 p-4 bg-blue-900 border border-blue-700 rounded">
                    <p class="text-blue-100 text-sm">
                        <strong>ℹ️ Info:</strong> When users click "Buy Now" on products, tickets are created in this category.
                    </p>
                </div>
            </div>

            <!-- Save Button -->
            <div class="flex gap-4">
                <button 
                    type="submit" 
                    class="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded transition text-lg"
                >
                    💾 Save Settings
                </button>
                <a 
                    href="/dashboard" 
                    class="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded transition text-center text-lg"
                >
                    Cancel
                </a>
            </div>
        </form>

        <!-- Configuration Info -->
        <div class="mt-12 bg-gray-800 rounded-lg border border-gray-700 p-8">
            <h3 class="text-xl font-bold mb-4">📋 Current Configuration</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <div class="bg-gray-700 p-3 rounded">
                    <p class="text-gray-400">Guild ID</p>
                    <p class="text-white font-mono">${settings.guildId || 'Not set'}</p>
                </div>
                <div class="bg-gray-700 p-3 rounded">
                    <p class="text-gray-400">Staff Role ID</p>
                    <p class="text-white font-mono">${settings.staffRoleId || 'Not set'}</p>
                </div>
                <div class="bg-gray-700 p-3 rounded">
                    <p class="text-gray-400">Ticket Category ID</p>
                    <p class="text-white font-mono">${settings.ticketCategoryId || 'Not set'}</p>
                </div>
                <div class="bg-gray-700 p-3 rounded">
                    <p class="text-gray-400">Buy Now Category ID</p>
                    <p class="text-white font-mono">${settings.buyNowCategory || 'Not set'}</p>
                </div>
                <div class="bg-gray-700 p-3 rounded">
                    <p class="text-gray-400">Ticket Log Channel ID</p>
                    <p class="text-white font-mono">${settings.ticketLogChannelId || 'Not set'}</p>
                </div>
                <div class="bg-gray-700 p-3 rounded">
                    <p class="text-gray-400">Buy Now Log Channel ID</p>
                    <p class="text-white font-mono">${settings.buyNowLogChannel || 'Not set'}</p>
                </div>
            </div>
        </div>
    </div>
  `;

  return getLayout('Settings', content);
};
