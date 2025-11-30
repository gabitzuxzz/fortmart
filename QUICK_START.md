# 📹 FortMart Deployment - Quick Video Guide

If you prefer visual instructions, follow these steps in order:

## Step-by-Step Deployment Process

### ✅ Prerequisites (5 minutes)

Before starting, you need:
1. Discord Bot Token
2. Discord OAuth Secret
3. Discord Server ID (GUILD_ID)
4. Your Discord User ID (ADMIN_USER_ID)
5. GitHub Account
6. Netlify Account
7. Replit Account

**Get these from [Discord Developer Portal](https://discord.com/developers/applications)**

---

### 🔧 Setup (10 minutes)

1. **Create `.env` file:**
```env
DISCORD_TOKEN=your_token_here
DISCORD_CLIENT_ID=your_client_id
GUILD_ID=your_guild_id
ADMIN_USER_ID=your_user_id
DISCORD_OAUTH_SECRET=your_oauth_secret
PANEL_PORT=3000
NODE_ENV=production
```

2. **Verify locally:**
```bash
npm install
npm start
# Visit http://localhost:3000
```

3. **Push to GitHub:**
```bash
git init
git add .
git commit -m "FortMart deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fortmart
git push -u origin main
```

---

### 🌐 Deploy Web Panel on Netlify (5 minutes)

**Flow:**
1. Go to [Netlify](https://netlify.com) → Log in
2. **Add new site** → **Import existing project**
3. Select GitHub → Select `fortmart` repo
4. Click **Deploy site**
5. Go to **Settings** → **Environment variables**
6. Add all variables from `.env`
7. Go to **Deploys** → **Trigger deploy**

**Result:** Web panel live at `https://your-site.netlify.app` ✅

---

### 🤖 Deploy Bot on Replit (5 minutes)

**Flow:**
1. Go to [Replit](https://replit.com) → Log in
2. **Create** → **Import from GitHub**
3. Paste: `https://github.com/YOUR_USERNAME/fortmart`
4. Click **Secrets** (lock icon)
5. Add all variables from `.env`
6. Click **Run**

**Result:** Bot running at `https://fortmart-username.replit.dev` ✅

---

### ⏰ Keep Bot Alive (2 minutes)

**Flow:**
1. Go to [UptimeRobot](https://uptimerobot.com) → Sign up
2. **Add Monitor**
3. Type: HTTP(s)
4. URL: (your Replit URL)
5. Check interval: 5 minutes
6. **Create**

**Result:** Bot stays online 24/7 ✅

---

## Testing Your Deployment

After deployment, test:

1. **Web Panel**
   - Visit web panel URL in browser
   - Log in with Discord
   - Create a test product
   - Post to Discord

2. **Discord Bot**
   - Bot should be online in Discord
   - `/list_products` should work
   - Test "Buy Now" button
   - Test modal submission

3. **24/7 Uptime**
   - Let Replit run for 5 minutes
   - Check it's still online

---

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| "Bot not found" | Check GUILD_ID, restart bot |
| "Secrets not working" | Verify secret names match `.env`, restart bot |
| "Web panel 404" | Check Netlify publish directory |
| "Bot goes offline" | Check UptimeRobot is active |
| "Modal errors" | Check bot has Message Content Intent |

---

## Support Links

- 📖 Full guide: See `DEPLOYMENT_GUIDE.md`
- 💬 Discord help: [Discord Developers](https://discord.gg/discord-developers)
- 🆘 Issues: Check GitHub Issues

---

## Command Reference

**Local development:**
```bash
npm install          # Install dependencies
npm start            # Start bot + web panel
npm run build        # Build for production
```

**Git commands:**
```bash
git add .            # Stage all changes
git commit -m "msg"  # Commit changes
git push             # Push to GitHub
git branch -M main   # Rename to main
```

---

Estimated Total Time: **30 minutes** ⏱️

**Status after completion**: ✅ Bot online 24/7, web panel live, everything working!
