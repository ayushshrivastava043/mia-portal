#!/bin/bash

echo "🚀 Starting deployment process for Mia's Portal..."
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit: Mia's Portal"
fi

# Show deployment options
echo "========================================="
echo "  Deployment Options:"
echo "========================================="
echo ""
echo "1. Netlify (Easiest - Static site)"
echo "   → Fast deployment"
echo "   → Free HTTPS & CDN"
echo "   → One-click deploy"
echo ""
echo "2. Vercel (Also Easy - Static site)"
echo "   → Great performance"
echo "   → Free tier available"
echo "   → Edge network"
echo ""
echo "3. Railway (For AI Server)"
echo "   → Perfect for Python backend"
echo "   → Free tier available"
echo ""
echo "========================================="
echo ""

# Ask for deployment method
read -p "Choose deployment method (1/2/3): " choice

case $choice in
    1)
        echo "📘 Netlify Deployment Selected"
        echo ""
        echo "Steps:"
        echo "1. Go to https://www.netlify.com"
        echo "2. Sign up/Login"
        echo "3. Click 'Add new site' → 'Deploy with Git'"
        echo "4. Connect GitHub and select this repo"
        echo "5. Set build command: echo 'Static site'"
        echo "6. Set publish directory: mia_portal"
        echo "7. Click 'Deploy site'"
        echo ""
        echo "Your site will be live at: https://your-site.netlify.app"
        ;;
    2)
        echo "📗 Vercel Deployment Selected"
        echo ""
        echo "Steps:"
        echo "1. Go to https://vercel.com"
        echo "2. Sign up/Login with GitHub"
        echo "3. Click 'Add New...' → 'Project'"
        echo "4. Import this repository"
        echo "5. Framework: Other"
        echo "6. Click 'Deploy'"
        echo ""
        echo "Your site will be live at: https://your-site.vercel.app"
        ;;
    3)
        echo "📙 Railway Deployment Selected"
        echo ""
        echo "Steps:"
        echo "1. Install Railway CLI: npm install -g @railway/cli"
        echo "2. Login: railway login"
        echo "3. In mia_portal directory: railway init"
        echo "4. Deploy: railway up"
        echo ""
        echo "Your API will be live at: https://your-project.up.railway.app"
        ;;
    *)
        echo "❌ Invalid choice"
        ;;
esac

echo ""
echo "========================================="
echo "📚 Read full instructions: DEPLOY_INSTRUCTIONS.md"
echo "========================================="
