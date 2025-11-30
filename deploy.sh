#!/bin/bash

# FortMart Deployment Script
# Automates deployment to Netlify + Replit

echo "🚀 FortMart Deployment Helper"
echo "================================"
echo ""

# Check git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

# Check node is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v18+ first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Check .env exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found!"
    echo "Please create .env file with your Discord tokens:"
    echo ""
    echo "DISCORD_TOKEN=your_bot_token"
    echo "DISCORD_CLIENT_ID=your_client_id"
    echo "GUILD_ID=your_guild_id"
    echo "ADMIN_USER_ID=your_user_id"
    echo "DISCORD_OAUTH_SECRET=your_oauth_secret"
    echo "PANEL_PORT=3000"
    echo "NODE_ENV=production"
    echo ""
    exit 1
fi

echo "📝 Creating .env.example for repository..."
cp .env .env.example.backup
cat > .env.example << EOF
# Discord Bot Settings
DISCORD_TOKEN=your_bot_token_here
DISCORD_CLIENT_ID=your_client_id_here
GUILD_ID=your_guild_id_here
ADMIN_USER_ID=your_user_id_here

# Web Panel Settings
DISCORD_OAUTH_SECRET=your_oauth_secret_here
PANEL_PORT=3000
NODE_ENV=production
EOF

echo "✅ Created .env.example"
echo ""

# Initialize git if needed
if [ ! -d .git ]; then
    echo "🔧 Initializing Git repository..."
    git init
    git branch -M main
    echo ""
fi

# Check if origin is set
if ! git remote | grep -q origin; then
    echo "📌 Git remote not found."
    echo "Please enter your GitHub repository URL:"
    read -p "GitHub URL: " github_url
    git remote add origin "$github_url"
fi

echo "📤 Pushing to GitHub..."
git add .
git commit -m "FortMart Discord Bot - Ready for deployment" || echo "Already up to date"
git push -u origin main

echo ""
echo "================================"
echo "✅ Deployment Preparation Complete!"
echo "================================"
echo ""
echo "📝 Next Steps:"
echo ""
echo "1️⃣  DEPLOY WEB PANEL (Netlify):"
echo "   • Go to https://netlify.com"
echo "   • Click 'Add new site' → 'Import an existing project'"
echo "   • Select your GitHub repository"
echo "   • Add environment variables (copy from .env)"
echo "   • Deploy!"
echo ""
echo "2️⃣  DEPLOY BOT (Replit):"
echo "   • Go to https://replit.com"
echo "   • Click 'Create' → 'Import from GitHub'"
echo "   • Paste your repository URL"
echo "   • Add secrets from .env file"
echo "   • Click 'Run' to start bot"
echo ""
echo "3️⃣  KEEP BOT ALIVE (UptimeRobot):"
echo "   • Go to https://uptimerobot.com"
echo "   • Create monitor for your Replit URL"
echo "   • Set interval to 5 minutes"
echo "   • Bot stays online 24/7!"
echo ""
echo "🔗 GitHub Repository: $(git config --get remote.origin.url)"
echo ""
