# FortMart Deployment - Visual Guide

## 🎯 The Simplest Path: Netlify + Replit (30 minutes)

```
┌─────────────────────────────────────────────────────────────┐
│                    FortMart Deployment                      │
│                      (Best & Fastest)                       │
└─────────────────────────────────────────────────────────────┘

STEP 1: Prepare (5 min)
┌──────────────────────────────────┐
│ Gather Discord Tokens            │
│ • DISCORD_TOKEN                  │
│ • DISCORD_CLIENT_ID              │
│ • GUILD_ID                       │
│ • ADMIN_USER_ID                  │
│ • DISCORD_OAUTH_SECRET           │
└──────────────────────────────────┘
           ↓
STEP 2: GitHub (5 min)
┌──────────────────────────────────┐
│ Push Project to GitHub           │
│ • Create repo                    │
│ • git push                       │
│ • Verify on GitHub               │
└──────────────────────────────────┘
           ↓
STEP 3: Netlify (5 min)
┌──────────────────────────────────┐
│ Deploy Web Panel                 │
│ • Import from GitHub             │
│ • Add env variables              │
│ • Deploy!                        │
│ → https://your-site.netlify.app  │
└──────────────────────────────────┘
           ↓
STEP 4: Replit (5 min)
┌──────────────────────────────────┐
│ Deploy Discord Bot               │
│ • Import from GitHub             │
│ • Add secrets                    │
│ • Click Run                      │
│ → Bot online! ✅                 │
└──────────────────────────────────┘
           ↓
STEP 5: UptimeRobot (2 min)
┌──────────────────────────────────┐
│ Keep Bot Online 24/7             │
│ • Create monitor                 │
│ • Paste Replit URL               │
│ • 5-minute interval              │
│ → Always online! ✅              │
└──────────────────────────────────┘
           ↓
SUCCESS! 🎉
┌──────────────────────────────────┐
│ Web: https://your-site.netlify.app
│ Bot: Online 24/7 in Discord      │
│ Cost: $0                         │
│ Time: 30 minutes                 │
└──────────────────────────────────┘
```

---

## 📊 Hosting Options Comparison

```
┌─────────────────┬──────────┬──────────┬──────────┬──────────┐
│   OPTION        │  COST    │  TIME    │ 24/7 BOT │ QUALITY  │
├─────────────────┼──────────┼──────────┼──────────┼──────────┤
│ Netlify+Replit  │   $0     │  30 min  │   YES*   │ ★★★★★   │
│                 │          │          │(w/ Robot)│          │
├─────────────────┼──────────┼──────────┼──────────┼──────────┤
│ Railway.app     │   $5     │  15 min  │   YES    │ ★★★★★   │
│                 │ /month   │          │          │          │
├─────────────────┼──────────┼──────────┼──────────┼──────────┤
│ Heroku          │   $7     │  15 min  │   YES    │ ★★★★    │
│                 │ /month   │          │          │          │
├─────────────────┼──────────┼──────────┼──────────┼──────────┤
│ Oracle Cloud    │   $0     │  45 min  │   YES    │ ★★★★★   │
│                 │          │          │          │          │
└─────────────────┴──────────┴──────────┴──────────┴──────────┘

* With UptimeRobot free monitoring
```

---

## 🔑 Getting Discord IDs - Flowchart

```
START
  ↓
Discord Settings
  ↓
  ├─→ Advanced
  │     ↓
  │   Enable Developer Mode
  │     ↓
  │   Right-Click Server
  │     ↓
  │   Copy Server ID ✓ (GUILD_ID)
  │
  └─→ Right-Click Your Profile
        ↓
      Copy User ID ✓ (ADMIN_USER_ID)

Developer Portal (discord.com/developers)
  ↓
  ├─→ Your Application
  │     ↓
  │   General Information
  │     ↓
  │   Copy Application ID ✓ (DISCORD_CLIENT_ID)
  │
  └─→ Bot
        ↓
      Copy Token ✓ (DISCORD_TOKEN)
      
  └─→ OAuth2
        ↓
      General
        ↓
      Copy Client Secret ✓ (DISCORD_OAUTH_SECRET)

✅ All 5 values collected!
```

---

## 📁 File Structure After Deployment

```
FortMart/ (Your GitHub repo)
│
├── 📄 index.js                 (Main entry point)
├── 📄 package.json             (Dependencies)
├── 📄 .env                     (Secrets - DON'T COMMIT)
├── 📄 netlify.toml            (Netlify config)
│
├── 📁 src/
│   ├── 🤖 bot/
│   │   ├── client.js
│   │   ├── commands/          (9 commands)
│   │   └── handlers/          (6 handlers)
│   └── 🌐 panel/
│       ├── routes/            (Web endpoints)
│       └── views/             (HTML templates)
│
├── 💾 data/
│   ├── products.json          (Your products)
│   ├── categories.json        (Ticket categories)
│   └── stats.json             (Sales stats)
│
└── 📚 Documentation/
    ├── README.md              (Overview)
    ├── DEPLOYMENT_INSTRUCTIONS.md (Start here!)
    ├── QUICK_START.md         (30 min guide)
    └── DEPLOYMENT_GUIDE.md    (Complete ref)
```

---

## 🚦 Deployment Status Checklist

```
LOCAL DEVELOPMENT
 ✅ npm install
 ✅ Create .env file
 ✅ npm start
 ✅ Test http://localhost:3000

GITHUB
 ✅ git init
 ✅ git add .
 ✅ git commit
 ✅ Create GitHub repo
 ✅ git push

NETLIFY (Web Panel)
 ⬜ Create account
 ⬜ Import from GitHub
 ⬜ Add environment variables
 ⬜ Deploy
 ⬜ Test web panel URL

REPLIT (Discord Bot)
 ⬜ Create account
 ⬜ Import from GitHub
 ⬜ Add secrets
 ⬜ Click Run
 ⬜ Test bot in Discord

UPTIMEROBOT (24/7)
 ⬜ Create account
 ⬜ Add HTTP monitor
 ⬜ Paste Replit URL
 ⬜ Set 5-minute interval
 ⬜ Monitor active

FINAL VERIFICATION
 ⬜ Web panel loads
 ⬜ Login works
 ⬜ Bot shows online
 ⬜ Commands work
 ⬜ Buttons work
 ⬜ Modals work
 ⬜ UptimeRobot green

🎉 LAUNCH COMPLETE!
```

---

## 📝 Environment Variables at a Glance

```
┌────────────────────────────────────────────────────┐
│           .env File Variables                      │
├────────────────────────────────────────────────────┤
│                                                    │
│ DISCORD_TOKEN=MTA4NTMyNjY3...                     │
│ ↳ From: Bot section in Developer Portal           │
│                                                    │
│ DISCORD_CLIENT_ID=1088...                         │
│ ↳ From: General Information in Developer Portal   │
│                                                    │
│ GUILD_ID=123456789...                             │
│ ↳ From: Right-click Discord server                │
│                                                    │
│ ADMIN_USER_ID=987654321...                        │
│ ↳ From: Right-click your Discord profile          │
│                                                    │
│ DISCORD_OAUTH_SECRET=kXp9...                      │
│ ↳ From: OAuth2 → General in Developer Portal      │
│                                                    │
│ PANEL_PORT=3000                                   │
│ ↳ Standard port for web panel                     │
│                                                    │
│ NODE_ENV=production                               │
│ ↳ Set for deployment (not local)                  │
│                                                    │
└────────────────────────────────────────────────────┘
```

---

## 🎯 What Happens After Each Step

```
STEP 1: GitHub Push
├─ Code uploaded to GitHub ✓
└─ Ready for Netlify & Replit to access

STEP 2: Netlify Deploy
├─ Web panel live at https://your-site.netlify.app ✓
├─ Can create/manage products ✓
└─ Can post to Discord ✓

STEP 3: Replit Deploy
├─ Bot code running on Replit servers ✓
├─ Bot connects to Discord ✓
├─ Commands registered in your guild ✓
└─ Bot appears online in Discord ✓

STEP 4: UptimeRobot Monitor
├─ Checks Replit URL every 5 minutes ✓
├─ If down, automatically triggers ✓
├─ Keeps bot alive 24/7 ✓
└─ Sends you status emails ✓

RESULT: Fully Deployed System 🎉
├─ Web Admin Panel: Accessible worldwide
├─ Discord Bot: Online 24/7
├─ No code changes needed
└─ Everything automated!
```

---

## ⏱️ Time Breakdown

```
Activity                    Time        Cumulative
─────────────────────────────────────────────────
Gather Discord IDs          5 min       5 min
Create GitHub account       3 min       8 min
Push to GitHub              5 min       13 min
Create Netlify account      2 min       15 min
Deploy to Netlify           5 min       20 min
Create Replit account       2 min       22 min
Deploy to Replit            5 min       27 min
Create UptimeRobot monitor  2 min       29 min
Testing                     5 min       34 min

TOTAL: ~35 minutes (conservative estimate)
```

---

## 🆘 Quick Troubleshooting

```
Problem                 Check This
─────────────────────────────────────────────
Bot won't start         Secrets in Replit match .env
Web shows 404           Environment vars in Netlify
Can't login to web      ADMIN_USER_ID correct
Bot goes offline        UptimeRobot monitor active
Commands don't show     GUILD_ID correct, restart bot
Modal won't submit      Check Replit console logs
Netlify page not load   Check .env vars match Netlify vars

→ Full troubleshooting: See DEPLOYMENT_GUIDE.md
```

---

## 📞 Quick Links

```
Get Help Here                              URL
───────────────────────────────────────────────────────────
Discord Developer Portal                   discord.com/developers
Netlify Dashboard                          netlify.com
Replit Dashboard                           replit.com
UptimeRobot Dashboard                      uptimerobot.com

This Project Docs
───────────────────────────────────────────────────────────
Quick Start Guide                          ./QUICK_START.md
Full Deployment Guide                      ./DEPLOYMENT_GUIDE.md
Deployment Instructions                    ./DEPLOYMENT_INSTRUCTIONS.md

Discord Communities
───────────────────────────────────────────────────────────
Discord Developers                         discord.gg/discord-developers
Discord.js Guide                           guide.discordjs.org/
```

---

## ✨ Feature Overview After Deployment

```
YOUR DEPLOYED SYSTEM
│
├─ 🌐 WEB ADMIN PANEL (Netlify)
│   ├─ Dashboard with stats
│   ├─ Product management
│   ├─ Channel selection
│   ├─ Direct Discord posting
│   ├─ Settings panel
│   └─ Category management
│
├─ 🤖 DISCORD BOT (Replit, 24/7)
│   ├─ 9 Slash commands
│   ├─ Buy Now buttons
│   ├─ Purchase modals
│   ├─ Ticket creation
│   ├─ Statistics tracking
│   └─ Professional logging
│
└─ 💾 DATA STORAGE (JSON)
    ├─ Products database
    ├─ Sales statistics
    ├─ Ticket categories
    └─ Auto-saved to files
```

---

## 🎉 Success Indicators

You'll know it's working when you see:

```
✅ Web Panel
  └─ Can access https://your-site.netlify.app
  └─ Can login with Discord
  └─ Can create products
  └─ Can post embeds

✅ Discord Bot
  └─ Bot shows online in your server
  └─ /list_products command works
  └─ Buy Now button works
  └─ Purchase form submits

✅ 24/7 Monitoring
  └─ UptimeRobot shows green uptime
  └─ Bot still online after 1 hour
  └─ No interruptions

🎉 YOU'RE DONE! Everything is working!
```

---

**Next Step**: Read [DEPLOYMENT_INSTRUCTIONS.md](./DEPLOYMENT_INSTRUCTIONS.md)

**Time to Deploy**: ~30-35 minutes
**Cost**: $0 (free option)
**Difficulty**: ⭐⭐ (Easy)

**Let's go! 🚀**
