# Cloudflare Pages Deployment Guide

## Option 1: Automatic Deployment via GitHub (Recommended)

### Setup (5 minutes)

1. **Create GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Zeroskip website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/zeroskip-website.git
   git push -u origin main
   ```

2. **Connect to Cloudflare Pages**
   - Go to https://dash.cloudflare.com/
   - Click "Pages" → "Create a project"
   - Select "Connect to Git"
   - Authorize GitHub & select your `zeroskip-website` repo
   - Configure build settings:
     - **Framework**: Next.js
     - **Build command**: `npm run build`
     - **Build output directory**: `out`
   - Click "Save and Deploy"

3. **Wait for deployment** (~2 minutes)
   - Cloudflare auto-builds from source
   - Get a live URL: `https://zeroskip-website.pages.dev`
   - All future pushes to `main` auto-deploy

### Result
✅ **Live website at:** https://zeroskip-website.pages.dev

---

## Option 2: Manual Deployment with Wrangler (3 minutes)

### Prerequisites
```bash
npm install -g wrangler
```

### Deploy
```bash
# Build static files
npm run build

# Deploy to Cloudflare Pages
wrangler pages deploy out --project-name=zeroskip-website
```

### First time only: Authenticate
- Wrangler opens browser for Cloudflare login
- Authorize access to Pages
- Done!

### Result
✅ **Live website at:** https://zeroskip-website.pages.dev

---

## Option 3: Using GitHub Actions (CI/CD)

### Setup (optional, for automatic deployments)

1. **Get Cloudflare Credentials**
   - Cloudflare Dashboard → Account → API Tokens
   - Create token: "Edit Cloudflare Workers"
   - Copy the token

2. **Add to GitHub Secrets**
   - Repo Settings → Secrets → New secret
   - Name: `CLOUDFLARE_API_TOKEN`
   - Value: [paste token]
   - Name: `CLOUDFLARE_ACCOUNT_ID`
   - Value: [your account ID from Cloudflare]

3. **Push code**
   - GitHub Actions automatically builds & deploys
   - Watch progress: Repo → Actions tab

### Result
✅ **Auto-deployed on every push to `main`**

---

## Troubleshooting

### Build fails: "Command not found: npm"
**Solution:** Ensure Node.js is installed
```bash
node --version  # Should show v18+
```

### Deploy fails: "out/ directory not found"
**Solution:** Build first
```bash
npm run build
```

### Website shows 404
**Solution:** 
- Wait 1-2 minutes for deployment to complete
- Clear browser cache (Ctrl+Shift+Del)
- Check Cloudflare Pages dashboard for errors

### Custom domain?
1. Go to Cloudflare → Pages → Project Settings
2. Custom domains → Add domain
3. Update DNS at your domain registrar

---

## Verify Deployment

### Check if live:
```bash
curl https://zeroskip-website.pages.dev
```

### Expected output:
```html
<!DOCTYPE html>
<html lang="en">
...
```

---

## Next Steps

1. ✅ Website deployed
2. [ ] Add email form backend
3. [ ] Connect analytics (GA4)
4. [ ] Add 3D model
5. [ ] A/B testing setup

**Questions?** See README.md or create an issue on GitHub

