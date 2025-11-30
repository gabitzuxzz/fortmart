# FortMart Setup Guide - Step by Step

## Step 1: Create Discord Application

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application"
3. Give it a name: "FortMart"
4. Go to "Bot" tab
5. Click "Add Bot"
6. Under TOKEN, click "Copy"
   - Save this as `DISCORD_TOKEN` in `.env`
7. Scroll down to "TOKEN PERMISSIONS"
8. Select these permissions:
   - Send Messages
   - Embed Links
   - Use Application Commands
   - Manage Channels
   - Manage Messages
   - Read Message History
9. Copy the "Client ID" at top (save as `DISCORD_CLIENT_ID`)

## Step 2: Create Discord Server & Get IDs

1. Create a new Discord server (if you don't have one)
2. Get Server ID:
   - Enable Developer Mode (User Settings → Advanced → Developer Mode)
   - Right-click server name → "Copy Server ID"
   - Save as `GUILD_ID` in `.env`

## Step 3: Setup Channels & Roles

Create these in your Discord server:

### Roles
- Create role "Staff" or similar
  - Right-click → "Copy User ID" of role
  - Save as `staffRoleId` in `config.json` (will be auto-set by /setup_tickets)

### Channels
- **#support** - Where support panel will be posted
- **#tickets** (category) - Parent category for all tickets
- **#logs** - Where all ticket/sales logs go
- **#shop** - Where products will be posted

## Step 4: Setup Environment

1. Copy `.env.example` to `.env`
2. Fill in your values:
```
DISCORD_TOKEN=your_bot_token_from_step_1
DISCORD_CLIENT_ID=your_client_id_from_step_1
GUILD_ID=your_server_id_from_step_2
PANEL_PORT=3000
PANEL_USERNAME=admin
PANEL_PASSWORD=yourpassword
NODE_ENV=development
```

## Step 5: Install & Run

```bash
npm install
npm start
```

## Step 6: Setup Tickets System

1. In Discord, run: `/setup_tickets`
2. Select:
   - Support Channel: #support
   - Ticket Category: #tickets
   - Staff Role: @Staff
   - Log Channel: #logs

## Step 7: Add Products

### Via Discord Bot
```
/add_product id:OG001 name:"Fortnite OG Account" description:"Premium OG account" image_url:"https://..." stock:5
/post_product id:OG001 channel:#shop
```

### Via Web Panel
1. Go to http://localhost:3000
2. Login with credentials from `.env`
3. Click "📦 Products"
4. Click "➕ Create New Product"
5. Fill in details and submit

## Step 8: Test Everything

1. **Support Ticket**: Click "Open Ticket" button in #support
2. **Buy Product**: Click "Buy Now" on posted product
3. **Web Panel**: Check dashboard at http://localhost:3000

## Common Issues & Solutions

### Bot not showing commands
- Restart bot: `Ctrl+C` then `npm start`
- Make sure GUILD_ID is correct
- Check bot has proper permissions

### Web panel won't load
- Check if port 3000 is in use
- Try: `PANEL_PORT=3001 npm start`
- Check `.env` file is correct

### Can't create tickets
- Run `/setup_tickets` again
- Make sure all channels/roles exist
- Check staff role ID is correct

### Products not saving
- Ensure `data/` folder exists
- Check file permissions
- Try manually creating `data/products.json` with `[]`

---

Need help? Check README.md for full documentation!
