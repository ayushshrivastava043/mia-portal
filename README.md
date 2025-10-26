# 🌟 Mia's Portal

An intelligent AI-powered portfolio portal with agentic chatbot capabilities.

## ✨ Features

- 🤖 AI Chatbot with dynamic responses
- 📝 Training system for knowledge base
- 🎨 Modern, responsive UI
- ⚡ Fast and lightweight
- 🔒 Secure and scalable

## 🚀 Quick Deploy

### Option 1: Deploy to Netlify (Recommended)

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/YOUR_USERNAME/mia-portal)

**Steps:**
1. Click the button above or go to https://www.netlify.com
2. Sign up/Login
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repository
5. Build settings:
   - Build command: `echo 'Static site - no build needed'`
   - Publish directory: `mia_portal`
6. Click "Deploy site"
7. Wait 2-3 minutes
8. Your site is live! 🎉

### Option 2: Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/mia-portal)

**Steps:**
1. Click the button above or go to https://vercel.com
2. Sign up/Login with GitHub
3. Click "Add New..." → "Project"
4. Import your repository
5. Framework preset: "Other"
6. Root directory: `mia_portal`
7. Click "Deploy"
8. Wait 1-2 minutes
9. Your site is live! 🎉

## 📁 Project Structure

```
mia_portal/
├── index.html                 # Main portal page
├── assets/                    # All assets (images, JS, CSS)
├── ai_assistant_api/          # AI chatbot backend
│   ├── ai_server.py          # Flask API server
│   └── customize_mia.md       # Training instructions
├── requirements.txt           # Python dependencies
├── Procfile                   # Heroku deployment config
├── railway.json              # Railway deployment config
├── netlify.toml              # Netlify deployment config
├── vercel.json               # Vercel deployment config
└── DEPLOY_INSTRUCTIONS.md    # Detailed deployment guide
```

## 🔧 Setup

### Local Development

1. **Start Website Server:**
   ```bash
   cd mia_portal
   python3 -m http.server 4001
   ```
   Visit: http://localhost:4001

2. **Start AI Server:**
   ```bash
   cd mia_portal/ai_assistant_api
   python3 ai_server.py
   ```
   AI Server: http://localhost:7001

3. **Install Dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

## 🎓 Training the Chatbot

1. Go to http://localhost:4001
2. Scroll to "AI Bot Model Training"
3. Fill the 5-step form with your information
4. Submit
5. Chatbot is now trained with your data!

## 📚 Documentation

- `DEPLOY_INSTRUCTIONS.md` - Full deployment guide
- `AI_BOT_TRAINING_GUIDE.md` - Training instructions
- `HOW_TRAINING_WORKS.md` - How the system works

## 🎯 Features Breakdown

### Frontend (Static)
- ✅ Responsive design
- ✅ Avatar integration
- ✅ Training form
- ✅ All UI components

### Backend (AI Server)
- ✅ Chatbot responses
- ✅ Knowledge base management
- ✅ Training API
- ✅ REST API endpoints

## 🌐 Deployment Architecture

```
Frontend (Netlify/Vercel)
    ↓ HTTPS
AI Server (Railway/Render)
    ↓
Mia's Knowledge Base
```

## 💡 Pro Tips

1. **Free Tier**: Netlify and Vercel have generous free tiers
2. **Custom Domain**: Add your domain in site settings
3. **HTTPS**: Automatically provided by CDN
4. **CDN**: Global content delivery included
5. **Auto-Deploy**: Automatic deployment on git push

## 📞 Support

- Check `DEPLOY_INSTRUCTIONS.md` for detailed steps
- Check browser console for errors
- Check deployment logs in platform dashboard

## 📝 License

Free to use for personal and commercial projects.

---

**Made with ❤️ for Mia**
