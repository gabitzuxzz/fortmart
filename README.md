# 🛒 FortMart - Discord Commerce Bot with Admin Panel

A production-ready semi-autobuy + support tickets Discord bot with an integrated web admin panel. Built with Node.js, Discord.js v14, Express, and Tailwind CSS.

**Status**: ✅ Production Ready | Ready to Deploy

---

## 🚀 QUICK DEPLOYMENT (Start Here!)

**👉 [READ DEPLOYMENT INSTRUCTIONS - 30 MINUTES TO LIVE BOT](./DEPLOYMENT_INSTRUCTIONS.md)**

### Choose Your Hosting:
- **FREE** (Recommended): Netlify Web + Replit Bot → [Quick Start](./QUICK_START.md)
- **$5/month**: Railway.app (everything included) → [Railway Guide](./DEPLOYMENT_GUIDE.md#option-2-deploy-everything-to-railwayapp-5month-credit)
- **Complete Guide**: All hosting options → [Full Deployment Guide](./DEPLOYMENT_GUIDE.md)

---

## 📋 Features

### Discord Bot
- **Support Ticket System**: Users can open support tickets with modal forms
- **Product Management**: Complete product CRUD operations via slash commands
- **Purchase Requests**: Buyers can submit purchase offers with custom pricing
- **Statistics Tracking**: Real-time tracking of tickets and sales requests
- **Logging System**: Formatted embeds log all important events
- **Professional Embeds**: Clean, formatted messages with buttons and modals

### Web Admin Panel
- **Dashboard**: Overview of statistics and recent products
- **Product Management**: Create, edit, delete products
- **Session-based Authentication**: Secure login with environment-based credentials
- **Responsive Design**: Dark modern UI with Tailwind CSS
- **Real-time Data**: Always pulls latest data from JSON storage

## 🚀 Quick Start - Local Setup

### Prerequisites
- **Node.js** 18+ ([download](https://nodejs.org/))
- **Discord Bot Token** ([get from Discord Developer Portal](https://discord.com/developers/applications))
- **Discord Server** (admin permissions required)

### Step 1: Installation
```bash
cd FortMart
npm install
```

### Step 2: Create `.env` File
```bash
# Bot Configuration
DISCORD_TOKEN=your_bot_token_here
DISCORD_CLIENT_ID=your_client_id_here
GUILD_ID=your_guild_id_here

# Web Panel Configuration
PANEL_PORT=3000
ADMIN_USER_ID=your_discord_user_id_here
DISCORD_OAUTH_SECRET=your_oauth_secret_here

# Node Environment
NODE_ENV=development
```

### Step 3: Get Your Discord IDs
1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create or select your app
3. Go to **Bot** section → enable **Message Content Intent**
4. Copy your **Token** → paste as `DISCORD_TOKEN`
5. Go to **OAuth2** → **General** → copy **Client Secret** → paste as `DISCORD_OAUTH_SECRET`
6. Go to **General Information** → copy **Application ID** → paste as `DISCORD_CLIENT_ID`
7. Enable Developer Mode in Discord (Settings → Advanced → Developer Mode)
8. Right-click your server → **Copy Server ID** → paste as `GUILD_ID`
9. Right-click your profile → **Copy User ID** → paste as `ADMIN_USER_ID`

### Step 4: Start Locally
```bash
npm start
```

Visit: http://localhost:3000 in your browser

## 🌐 Deployment Guide

### **Option 1: Web Panel on Netlify + Bot on Replit (RECOMMENDED - BOTH FREE)**

#### Part A: Deploy Web Panel to Netlify

**Step 1: Push to GitHub**

```bash
git init
git add .
git commit -m "FortMart Discord Bot"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fortmart.git
git push -u origin main
```

**Step 2: Connect to Netlify**

1. Go to [Netlify](https://netlify.com) and create account
2. Click "Add new site" → "Import an existing project"
3. Click "GitHub" and authorize
4. Select your `fortmart` repository
5. Set these build settings:
   - **Build command**: `npm run build` (or leave blank)
   - **Publish directory**: Leave blank or `.`
6. Click "Deploy site"

**Step 3: Add Environment Variables in Netlify**

1. In your Netlify site dashboard, go to **Settings** → **Environment variables**
2. Click "Add a variable" and set:
   - `DISCORD_TOKEN`: Your bot token
   - `DISCORD_CLIENT_ID`: Your client ID
   - `GUILD_ID`: Your server ID
   - `ADMIN_USER_ID`: Your user ID
   - `DISCORD_OAUTH_SECRET`: Your OAuth secret
   - `PANEL_PORT`: `3000`
   - `NODE_ENV`: `production`

3. Redeploy: **Deploys** → **Trigger deploy** → **Deploy site**

**Your web panel URL**: `https://your-site-name.netlify.app`

⚠️ **Note**: Netlify has 30-second request timeout. Bot should run separately (see Part B).

#### Part B: Deploy Bot to Replit (Keeps Running 24/7)

**Step 1: Create Replit Project**

1. Go to [Replit.com](https://replit.com) and create account
2. Click **Create** → **Import from GitHub**
3. Paste: `https://github.com/YOUR_USERNAME/fortmart`
4. Click **Import from GitHub**

**Step 2: Add Secrets (Environment Variables)**

1. In Replit sidebar, click **Secrets** (lock icon)
2. Click **Got it** to see new interface
3. Add each variable by clicking **+ New secret**:
   - `DISCORD_TOKEN`: your bot token
   - `DISCORD_CLIENT_ID`: your client ID
   - `GUILD_ID`: your server ID
   - `ADMIN_USER_ID`: your user ID
   - `DISCORD_OAUTH_SECRET`: your OAuth secret
   - `PANEL_PORT`: `3000`
   - `NODE_ENV`: `production`

**Step 3: Run Bot**

1. Click **Run** button at top
2. Bot will start and show a public URL like: `https://fortmart-yourusername.replit.dev`
3. Keep browser tab open or upgrade to Replit Boosts to keep running

**Step 4: Keep Bot Alive 24/7 (Free)**

Free Replit stops after inactivity. Use **UptimeRobot** to ping it every 5 minutes:

1. Go to [UptimeRobot.com](https://uptimerobot.com) - create free account
2. Click **Add Monitor**
3. Select **HTTP(s)** monitor type
4. Paste your Replit URL: `https://fortmart-yourusername.replit.dev`
5. Set check interval to **5 minutes**
6. Click **Create Monitor**

Bot will now stay online 24/7! ✅

---

### **Option 2: Deploy Everything to Railway.app ($5/month credit)**

**Step 1: Create Railway Account**

1. Go to [Railway.app](https://railway.app)
2. Sign up with GitHub account
3. Create new project

**Step 2: Connect GitHub**

1. Click **New** → **GitHub Repo**
2. Select your `fortmart` repository
3. Railway auto-detects Node.js app

**Step 3: Add Environment Variables**

1. Go to **Variables** tab
2. Add all variables from your `.env`:
   - `DISCORD_TOKEN`
   - `DISCORD_CLIENT_ID`
   - `GUILD_ID`
   - `ADMIN_USER_ID`
   - `DISCORD_OAUTH_SECRET`
   - `PANEL_PORT=3000`
   - `NODE_ENV=production`

**Step 4: Deploy**

Railway automatically deploys on GitHub push. Your bot gets:
- Public URL: shown in Deployments tab
- Always-on (no inactivity shutdown)
- Free $5/month credit (more than enough)

---

### **Option 3: Deploy to Heroku (Paid - ~$7/month)**

```bash
npm install -g heroku
heroku login
heroku create your-app-name
git push heroku main

# Set environment variables:
heroku config:set DISCORD_TOKEN=your_token
heroku config:set DISCORD_CLIENT_ID=your_id
heroku config:set GUILD_ID=your_guild_id
heroku config:set ADMIN_USER_ID=your_user_id
heroku config:set DISCORD_OAUTH_SECRET=your_secret
heroku config:set PANEL_PORT=3000

# View logs:
heroku logs --tail
```

---

### **Option 4: Deploy to Oracle Cloud (Free Tier - Always Free)**

1. Sign up at [Oracle Cloud Always Free](https://www.oracle.com/cloud/free/)
2. Create Ubuntu VM instance (free tier eligible)
3. SSH into instance:
```bash
ssh ubuntu@your_instance_ip

# Install Node.js
sudo apt update
sudo apt install nodejs npm

# Clone your repo
git clone https://github.com/YOUR_USERNAME/fortmart.git
cd fortmart
npm install

# Create .env file with your secrets
nano .env
# Paste your environment variables

# Start bot in background
nohup npm start > bot.log 2>&1 &

# Check logs
tail -f bot.log
```

---

## 📊 Deployment Comparison

| Option | Web Panel | Bot | Cost | 24/7 | Setup |
|--------|-----------|-----|------|------|-------|
| **Netlify + Replit** | ✅ Free | ✅ Free | $0 | ✅ (with UptimeRobot) | ⭐⭐⭐ |
| **Railway** | ✅ Included | ✅ Included | $5/mo | ✅ Yes | ⭐⭐ |
| **Heroku** | ✅ Included | ✅ Included | $7/mo | ✅ Yes | ⭐⭐ |
| **Oracle Cloud** | ✅ Self-hosted | ✅ Self-hosted | $0 | ✅ Yes | ⭐⭐⭐⭐ |

**Recommended for beginners**: Netlify + Replit (free, easy, works great)

---

## 📈 Usage Guide



### Initial Setup (Discord)

1. **Run `/setup_tickets` command** (admin only)
   - Select the channel for the support panel
   - Select a category for ticket channels
   - Select the staff role
   - Select the logs channel

2. **Add products** using `/add_product`:
   ```
   /add_product id:OG001 name:"Fortnite OG Account" description:"Premium account" image_url:"https://..." stock:5
   ```

3. **Post products** using `/post_product`:
   ```
   /post_product id:OG001 channel:#shop
   ```

### Product Management Commands

All commands are admin-only (require `MANAGE_GUILD` permission):

- **`/add_product`** - Add a new product
  - Parameters: `id`, `name`, `description`, `image_url`, `stock`

- **`/edit_product`** - Edit existing product
  - Parameters: `id`, `name` (optional), `description` (optional), `image_url` (optional), `stock` (optional), `status` (optional)

- **`/post_product`** - Post product embed in a channel
  - Parameters: `id`, `channel`

- **`/set_stock`** - Update product stock
  - Parameters: `id`, `stock`

- **`/toggle_status`** - Change product status
  - Parameters: `id`, `status` (available/out_of_stock/coming_soon/paused)

- **`/list_products`** - List all products

- **`/delete_product`** - Remove a product
  - Parameters: `id`

- **`/sales_stats`** - View statistics
  - Shows total tickets, sales requests, and top products

### Web Admin Panel

Access at `http://localhost:3000`

**Default credentials:**
- Username: `admin`
- Password: `password123`

(Change in `.env` file)

**Features:**
- 📊 **Dashboard**: Overview of products, tickets, and sales
- 📦 **Products List**: View all products with quick actions
- ➕ **Create Product**: Add new products with full details
- ✏️ **Edit Product**: Modify existing products
- 🗑️ **Delete Product**: Remove products

### Customer Interactions

1. **Support Ticket** - User clicks "Open Ticket" button
   - Fills modal with issue topic and description
   - Private ticket channel created for user + staff
   - Ticket logged and staff notified

2. **Purchase Request** - User clicks "Buy Now" button
   - Fills modal with email, offer price, and payment method
   - Purchase request channel created
   - Staff can review and respond
   - Ticket can be closed after resolution

## 📁 Project Structure

```
FortMart/
├── index.js                          # Main entry point
├── package.json                      # Dependencies
├── .env                              # Environment variables (DO NOT commit)
├── .env.example                      # Example env file
├── .gitignore                        # Git ignore rules
│
├── config/
│   └── config.json                   # Bot configuration (generated)
│
├── data/
│   ├── products.json                 # Products storage
│   └── stats.json                    # Statistics storage
│
└── src/
    ├── bot/
    │   ├── client.js                 # Discord client setup
    │   ├── products.js               # Product utilities
    │   ├── tickets.js                # Ticket utilities
    │   ├── logging.js                # Logging utilities
    │   │
    │   ├── commands/                 # Slash commands
    │   │   ├── setupTickets.js
    │   │   ├── addProduct.js
    │   │   ├── editProduct.js
    │   │   ├── postProduct.js
    │   │   ├── setStock.js
    │   │   ├── toggleStatus.js
    │   │   ├── listProducts.js
    │   │   ├── salesStats.js
    │   │   └── deleteProduct.js
    │   │
    │   └── handlers/                 # Interaction handlers
    │       ├── commandHandler.js     # Command/modal/button router
    │       ├── buttonOpenTicket.js
    │       ├── buttonBuyNow.js
    │       ├── buttonCheckAvailability.js
    │       ├── buttonCloseTicket.js
    │       ├── modalCreateTicket.js
    │       └── modalPurchaseRequest.js
    │
    ├── panel/                        # Web admin panel
    │   ├── server.js                 # Express app setup
    │   │
    │   ├── routes/
    │   │   ├── auth.js               # Login/logout routes
    │   │   ├── dashboard.js          # Dashboard route
    │   │   └── products.js           # Product routes
    │   │
    │   ├── views/
    │   │   ├── layout.js             # HTML layout templates
    │   │   └── products.js           # Product page templates
    │   │
    │   └── middleware/
    │       └── auth.js               # Authentication middleware
    │
    └── utils/
        └── jsonManager.js            # JSON file utilities
```

## 🔐 Security Notes

1. **Environment Variables**: Never commit `.env` file
2. **Session Secret**: Change `SESSION_SECRET` in `.env` for production
3. **Credentials**: Update `PANEL_USERNAME` and `PANEL_PASSWORD`
4. **Discord Token**: Keep bot token private
5. **HTTPS**: Use HTTPS in production

## 💾 Data Storage

All data is stored as JSON files in the `data/` directory:

### `products.json`
```json
[
  {
    "id": "OG001",
    "name": "Fortnite OG Account",
    "description": "Stacked account with rare skins",
    "imageUrl": "https://example.com/image.jpg",
    "features": ["Email Changeable", "Full Access"],
    "stock": 3,
    "status": "available",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z"
  }
]
```

### `stats.json`
```json
{
  "totalTickets": 0,
  "totalSalesRequests": 0,
  "productsRequested": {
    "OG001": 5,
    "OG002": 3
  }
}
```

### `config.json`
```json
{
  "guildId": "123456789",
  "staffRoleId": "987654321",
  "ticketCategoryId": "111111111",
  "ticketLogChannelId": "222222222",
  "supportPanelChannelId": "333333333"
}
```

## 🛠️ Troubleshooting

### Bot not showing up
- Ensure invite URL includes `applications.commands` and `bot` scopes with proper permissions
- Permissions needed: `Send Messages`, `Create Public Threads`, `Manage Channels`, `Manage Messages`

### Commands not appearing
- Make sure bot is in the server
- Restart the bot after making changes
- Check that `GUILD_ID` is correct in `.env`

### Web panel not loading
- Check if port 3000 is available (or change `PANEL_PORT`)
- Ensure credentials in `.env` are set
- Check browser console for errors

### Products not saving
- Ensure `data/` directory has write permissions
- Check that JSON files are not corrupted

## 📝 Environment Variables Reference

| Variable | Description | Default |
|----------|-------------|---------|
| `DISCORD_TOKEN` | Bot authentication token | Required |
| `DISCORD_CLIENT_ID` | Bot client ID | Required |
| `GUILD_ID` | Server ID where bot operates | Required |
| `PANEL_PORT` | Web panel port | 3000 |
| `PANEL_USERNAME` | Admin panel username | admin |
| `PANEL_PASSWORD` | Admin panel password | password123 |
| `NODE_ENV` | Environment (development/production) | development |

## 🎨 Customization

### Colors & Branding
- Edit embed colors in command files (0x5865F2, etc.)
- Modify UI colors in view files (Tailwind classes)
- Update bot name in embeds and messages

### Button Labels
- Edit button text in command/handler files
- Customize modal field labels in handlers

### Panel UI
- HTML templates are in `src/panel/views/`
- Styled with Tailwind CSS via CDN
- Modify classes or add custom CSS in templates

## 📦 Dependencies

- **discord.js** (v14) - Discord bot framework
- **express** - Web framework for admin panel
- **express-session** - Session management
- **body-parser** - Form data parsing
- **dotenv** - Environment variable management
- **uuid** - Unique ID generation

## 📄 License

MIT License - Feel free to use and modify

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the code comments
3. Check Discord.js documentation: https://discord.js.org/

## ✨ Features Implemented

✅ Support ticket system with modals
✅ Product CRUD via slash commands
✅ Purchase request system
✅ Real-time statistics tracking
✅ Professional logging system
✅ Web admin panel with authentication
✅ Responsive UI with Tailwind CSS
✅ JSON-based data persistence
✅ Error handling and validation
✅ Production-ready code structure

---

**FortMart** - Built with ❤️ using Discord.js and Node.js
