# 🚀 FortMart Complete Deployment Guide

## Table of Contents
1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Recommended Setup: Netlify + Replit](#recommended-setup-netlify--replit)
3. [Alternative Options](#alternative-options)
4. [Troubleshooting](#troubleshooting)

---

## Pre-Deployment Checklist

Before deploying, ensure you have:

- [ ] Discord Server created
- [ ] Discord Bot created in Developer Portal
- [ ] Bot token copied
- [ ] Client ID copied
- [ ] OAuth2 Secret copied
- [ ] Guild ID (Server ID) obtained
- [ ] Admin User ID obtained
- [ ] GitHub account created
- [ ] Project pushed to GitHub

**Getting Discord IDs:**

1. Open [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application
3. Go to **Bot** section:
   - Copy **TOKEN** (this is DISCORD_TOKEN)
   - Enable **Message Content Intent**
   - Copy **Application ID** (this is DISCORD_CLIENT_ID)
4. Go to **OAuth2** → **General**:
   - Copy **Client Secret** (this is DISCORD_OAUTH_SECRET)
5. In Discord desktop app:
   - Enable Developer Mode (Settings → Advanced → Developer Mode)
   - Right-click your server → **Copy Server ID** (this is GUILD_ID)
   - Right-click your profile → **Copy User ID** (this is ADMIN_USER_ID)

---

## Recommended Setup: Netlify + Replit

### Complete Step-by-Step Guide

#### STEP 1: Push to GitHub

```bash
# Navigate to project
cd FortMart

# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "FortMart Discord Bot - Initial deployment"

# Rename branch to main
git branch -M main

# Add GitHub remote (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/fortmart.git

# Push to GitHub
git push -u origin main
```

Now visit: `https://github.com/YOUR_USERNAME/fortmart` to verify your repo is there.

---

#### STEP 2: Deploy Web Panel on Netlify

**2a. Create Netlify Account**
1. Go to [Netlify](https://netlify.com)
2. Click **Sign up** → **Sign up with GitHub**
3. Authorize Netlify to access your GitHub

**2b. Create New Site**
1. In Netlify dashboard, click **Add new site**
2. Choose **Import an existing project**
3. Click **GitHub**
4. Select your `fortmart` repository
5. Configure build settings:
   - **Build command**: Leave empty
   - **Publish directory**: (leave empty)
   - **Base directory**: (leave empty)
6. Click **Deploy site**

Netlify will now build and deploy your site! You'll get a URL like: `https://your-site-name.netlify.app`

**2c. Add Environment Variables**
1. Go to your Netlify site dashboard
2. Click **Settings** → **Environment variables**
3. Click **Add environment variable** and set:

| Key | Value |
|-----|-------|
| DISCORD_TOKEN | (copy from .env) |
| DISCORD_CLIENT_ID | (copy from .env) |
| GUILD_ID | (copy from .env) |
| ADMIN_USER_ID | (copy from .env) |
| DISCORD_OAUTH_SECRET | (copy from .env) |
| PANEL_PORT | 3000 |
| NODE_ENV | production |

4. Go to **Builds** → Click **Trigger deploy** → **Deploy site**

✅ **Web panel is now live!**

---

#### STEP 3: Deploy Bot on Replit

**3a. Create Replit Account**
1. Go to [Replit.com](https://replit.com)
2. Click **Sign up** → **Sign up with GitHub**
3. Authorize Replit

**3b. Import Project**
1. Click **Create** → **Import from GitHub**
2. Paste: `https://github.com/YOUR_USERNAME/fortmart`
3. Click **Import**
4. Wait for repository to clone

**3c. Add Secrets**
1. In left sidebar, click **Secrets** (lock icon)
2. For each variable in your `.env`, click **+ New secret**:

```
DISCORD_TOKEN = (your token)
DISCORD_CLIENT_ID = (your client id)
GUILD_ID = (your guild id)
ADMIN_USER_ID = (your user id)
DISCORD_OAUTH_SECRET = (your oauth secret)
PANEL_PORT = 3000
NODE_ENV = production
```

**3d. Start Bot**
1. Click **Run** button at top
2. Bot will start and show public URL: `https://fortmart-yourusername.replit.dev`
3. Save this URL for later!

✅ **Bot is running!**

---

#### STEP 4: Keep Bot Online 24/7 (Free)

Replit free tier stops after 1 hour of inactivity. Use UptimeRobot to ping it:

**4a. Create UptimeRobot Monitor**
1. Go to [UptimeRobot.com](https://uptimerobot.com)
2. Sign up for free account
3. Click **Add Monitor**
4. Set:
   - **Monitor Type**: HTTP(s)
   - **URL**: (your Replit URL from step 3d)
   - **Friendly name**: FortMart Bot
   - **Check interval**: 5 minutes
5. Click **Create Monitor**

✅ **Bot now stays online 24/7!**

---

### Summary

You now have:

| Component | Status | URL |
|-----------|--------|-----|
| **Web Panel** | ✅ Live | https://your-site-name.netlify.app |
| **Discord Bot** | ✅ Running | https://fortmart-username.replit.dev |
| **24/7 Uptime** | ✅ Enabled | UptimeRobot monitoring |

**Total Cost**: $0 (all free services)

---

## Alternative Options

### Option 2: All on Railway (Simpler - $5/month)

Railway is simpler because one deployment serves both web and bot:

1. Go to [Railway.app](https://railway.app)
2. Sign up with GitHub
3. Create new project → **Deploy from GitHub**
4. Select `fortmart` repo
5. Add all environment variables
6. Deploy!

Everything runs in one place for ~$5/month.

### Option 3: All on Heroku (Easiest - $7/month)

```bash
npm install -g heroku
heroku login
heroku create your-app-name
heroku config:set DISCORD_TOKEN=xxx
heroku config:set DISCORD_CLIENT_ID=xxx
heroku config:set GUILD_ID=xxx
heroku config:set ADMIN_USER_ID=xxx
heroku config:set DISCORD_OAUTH_SECRET=xxx
heroku config:set PANEL_PORT=3000
git push heroku main
```

### Option 4: Oracle Cloud VM (Always Free)

1. Create free Oracle Cloud account
2. Launch free Ubuntu VM
3. SSH in and run:

```bash
sudo apt update && sudo apt install nodejs npm
git clone https://github.com/YOUR_USERNAME/fortmart
cd fortmart
npm install
# Create .env file
nano .env
# Paste your credentials
# Start bot
nohup npm start &
```

---

## Troubleshooting

### Bot won't start on Replit

**Error**: `DISCORD_TOKEN is not defined`

**Solution**:
1. Go to **Secrets** in Replit sidebar
2. Check all variables are added correctly
3. Click **...** on each secret and verify values
4. Restart the bot (click **Run** again)

### Web panel shows 404 on Netlify

**Cause**: Netlify might be treating this as static site

**Solution**:
1. In Netlify, go to **Settings** → **Build & deploy**
2. Set **Build command**: `npm run build`
3. Set **Publish directory**: `.`
4. Redeploy

### Bot connection drops after 5 minutes on Replit

**Cause**: UptimeRobot not pinging

**Solution**:
1. Go to [UptimeRobot.com](https://uptimerobot.com)
2. Check monitor is **Active** (toggle should be green)
3. Check interval is set to **5 minutes**
4. Wait 5 minutes for first ping

### Can't access web panel from Netlify

**Error**: `CORS` or authentication issues

**Solution**:
1. Check `ADMIN_USER_ID` in environment variables
2. Check `DISCORD_OAUTH_SECRET` is correct
3. Try logging in with your Discord account (top right)

### Bot commands not showing in Discord

**Cause**: Bot not registered in your guild

**Solution**:
1. Check `GUILD_ID` is correct
2. Restart bot (on Replit: click **Run** again)
3. Wait 30 seconds for commands to register
4. Restart Discord client (close and reopen)

### "Something went wrong" error when using modals

**Cause**: Usually Discord API timeout

**Solution**:
1. Check bot has **Message Content Intent** enabled
2. Verify bot permissions in Discord server
3. Check bot rank is higher than user
4. Check console logs in Replit for errors

---

## Security Best Practices

✅ **DO:**
- Keep `.env` file locally only (never commit)
- Use environment variables in deployed services
- Regenerate bot token if compromised
- Use Discord OAuth for authentication
- Enable 2FA on Discord account

❌ **DON'T:**
- Commit `.env` file to GitHub
- Share bot token publicly
- Use weak passwords
- Disable Intent flags
- Allow bot to have excessive permissions

---

## Monitoring & Maintenance

**Weekly:**
- Check UptimeRobot status
- Verify bot is online
- Monitor error logs

**Monthly:**
- Review stats in web panel
- Check for updates to discord.js
- Backup important data

---

## Getting Help

**For Discord.js issues:**
- Official docs: https://discord.js.org/
- Troubleshooting: https://guide.discordjs.org/

**For Netlify issues:**
- Community: https://discord.gg/netlify
- Docs: https://docs.netlify.com/

**For Replit issues:**
- Community: https://discord.gg/replit
- Docs: https://docs.replit.com/

---

## Quick Reference

**Local URLs:**
```
Web Panel: http://localhost:3000
API: http://localhost:3000/api
```

**Production URLs:**
```
Web Panel: https://your-site-name.netlify.app
Bot: https://fortmart-username.replit.dev
```

**Important Files:**
```
.env              - Environment variables (DON'T COMMIT)
config/config.json - Bot configuration
data/products.json - Products database
netlify.toml      - Netlify configuration
```

---

**Happy hosting! 🚀**
