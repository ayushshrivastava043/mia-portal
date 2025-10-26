# 🚀 Deploy Mia's Portal to Cloud

## Quick Deploy Options

### Option 1: Netlify (Recommended - Easiest)

**Steps:**
1. Push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Deploy Mia's portal"
   git remote add origin https://github.com/yourusername/mia-portal.git
   git push -u origin main
   ```

2. Deploy to Netlify:
   - Go to https://www.netlify.com
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repo
   - Build settings:
     - Build command: `echo 'Static site - no build needed'`
     - Publish directory: `mia_portal`
   - Click "Deploy site"
   - Wait 2-3 minutes
   - Get your URL: `https://your-site.netlify.app`

**Note:** The AI server needs to be deployed separately or use Netlify Functions.

---

### Option 2: Vercel (Also Easy)

**Steps:**
1. Push to GitHub (same as above)

2. Deploy to Vercel:
   - Go to https://vercel.com
   - Click "Add New..." → "Project"
   - Import your GitHub repo
   - Framework preset: Other
   - Root directory: `mia_portal`
   - Click "Deploy"
   - Wait 1-2 minutes
   - Get your URL: `https://your-site.vercel.app`

---

### Option 3: Railway (For AI Server)

**Steps:**
1. Install Railway CLI:
   ```bash
   npm install -g @railway/cli
   ```

2. Login:
   ```bash
   railway login
   ```

3. Initialize project:
   ```bash
   cd mia_portal/ai_assistant_api
   railway init
   ```

4. Deploy:
   ```bash
   railway up
   ```

5. Get URL:
   - Railway will provide a URL like: `https://your-project.up.railway.app`
   - Set environment variable `PORT` if needed

---

## 🔧 Important Configuration

### For AI Server on Separate Cloud

The chatbot needs the AI server running. Options:

**Option A: Deploy AI server separately**
- Deploy `ai_assistant_api/` to Railway/Render/Heroku
- Update chatbot endpoint in `assets/js/enhanced-chatbot-widget-fixed.js`:
  ```javascript
  enhancedEndpoint: 'https://your-ai-server.up.railway.app/api/chat'
  ```

**Option B: Use Netlify Functions**
- Create `netlify/functions/train.js` (for training endpoint)
- Create `netlify/functions/chat.js` (for chat endpoint)

**Option C: Use existing public AI API**
- Update endpoint to use OpenAI/Claude API
- Or any other AI service

---

## 📝 Environment Variables

### For Railway/Render:
```bash
PORT=7001
FLASK_ENV=production
```

### For Netlify:
Set in Site Settings → Environment Variables

---

## 🎯 Current Setup

### What Works Now:
- ✅ Website (static HTML/CSS/JS)
- ✅ Avatar integration
- ✅ Training form
- ✅ All frontend features

### What Needs Cloud AI Server:
- ⚠️ Chatbot responses
- ⚠️ Training updates
- ⚠️ Dynamic interactions

### Quick Test:
1. Deploy website to Netlify/Vercel
2. Test static features
3. Deploy AI server to Railway/Render
4. Update chatbot endpoint
5. Test chatbot

---

## 📊 Recommended Architecture

```
Frontend (Netlify/Vercel)
    ↓
AI Server (Railway/Render)
    ↓
Mia's Database (In-memory or SQLite)
```

---

## 🚀 One-Click Deploy

### Netlify Deploy Button

Create `README.md`:

```markdown
# Mia's Portal

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/yourusername/mia-portal)
```

### Vercel Deploy Button

```markdown
# Mia's Portal

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/mia-portal)
```

---

## 💡 Pro Tips

1. **Use GitHub**: Always push to GitHub first
2. **Free Tier**: Netlify and Vercel have free tier
3. **Custom Domain**: Add your domain in settings
4. **HTTPS**: Automatically provided
5. **CDN**: Global CDN included

---

## 📞 Need Help?

1. Check deployment logs in Netlify/Vercel dashboard
2. Use browser DevTools to see errors
3. Check CORS settings if AI server on different domain

