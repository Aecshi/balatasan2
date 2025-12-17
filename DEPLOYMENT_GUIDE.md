# Deployment Guide - Balatasan Shores UI

## Quick Start - Deploy in 5 Minutes

### Option 1: Vercel (Recommended) ⭐

**Why Vercel?**
- Easiest setup (works with GitHub)
- Auto-deploys on every Git push
- Free tier is very generous
- Perfect for React/Vite apps

#### Step 1: Create GitHub Repository

```bash
# In your project folder
git init
git add .
git commit -m "Initial commit - ready for deployment"
git remote add origin https://github.com/YOUR_USERNAME/balatasan-shores-ui.git
git branch -M main
git push -u origin main
```

#### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** → Select **"Continue with GitHub"**
3. Authorize Vercel to access your GitHub account
4. Click **"Add New"** → **"Project"** → Select your repository
5. Vercel automatically detects your Vite configuration
6. Click **"Environment Variables"** and add:
   ```
   VITE_SUPABASE_URL = (your Supabase URL)
   VITE_SUPABASE_ANON_KEY = (your Supabase public key)
   ```
7. Click **"Deploy"**

**That's it!** Your site is now live at `https://your-project-name.vercel.app`

#### Step 3: Update Supabase RLS (if needed)

Your Supabase needs to allow requests from your new domain:

1. Go to **Supabase Dashboard** → Your Project
2. Settings → Security → Allowed Origins (or CORS)
3. Add your Vercel URL: `https://your-project-name.vercel.app`

#### Step 4: Auto-Deploy on Every Git Push

```bash
# Make changes locally
git add .
git commit -m "Your change message"
git push origin main
```

Vercel automatically deploys within 2-3 minutes!

---

### Option 2: Netlify

**Why Netlify?**
- Also very easy
- Good free tier
- Great UI and analytics
- Good alternative to Vercel

#### Step 1: Push to GitHub (same as Vercel above)

#### Step 2: Deploy to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **GitHub** and authorize
4. Select your repository
5. Configure build settings:
   - **Build command:** `bun run build`
   - **Publish directory:** `dist`
6. Click **"Environment"** and add variables:
   ```
   VITE_SUPABASE_URL = (your URL)
   VITE_SUPABASE_ANON_KEY = (your key)
   ```
7. Click **"Deploy Site"**

**Your site is live!** At `https://your-project-name.netlify.app`

---

## Verification Checklist

Before deploying, ensure:

- ✅ Your `.env.local` file is in `.gitignore` (don't commit secrets!)
- ✅ Local build succeeds: `bun run build`
- ✅ No errors in `dist/` folder
- ✅ All pages load locally: `bun run preview`
- ✅ Supabase credentials are correct
- ✅ Supabase RLS policies allow public access
- ✅ GitHub repository is public (or private with proper access)

---

## Pre-Deployment Testing

### Test the production build locally:

```bash
# Build for production
bun run build

# Preview the production build
bun run preview
```

Then open `http://localhost:4173` and test:
- [ ] Homepage loads correctly
- [ ] Navigation works
- [ ] Can type in login form
- [ ] Can submit signup form
- [ ] Reviews load
- [ ] Images display properly

---

## After Deployment

### 1. Update Your Domain (Optional)

**For Vercel:**
- Settings → Domains → Add custom domain
- Follow DNS instructions from your domain registrar

**For Netlify:**
- Site settings → Domain management → Add custom domain

### 2. Update Supabase CORS

Add your production URL to Supabase:
1. Project Settings → API Configuration
2. Add to allowed origins: `https://your-domain.com`

### 3. Monitor Deployments

**Vercel:**
- Dashboard shows all deployments
- Automatic rollback available
- Analytics built-in

**Netlify:**
- Deployments tab shows history
- Automatic rollback available
- Analytics built-in

---

## Troubleshooting

### "Cannot find module" errors after deploy

**Solution:** Make sure `.env.local` variables are added in hosting settings:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### Reviews/Auth not working after deploy

**Solution:** Update Supabase CORS settings to include your new domain

### Build fails on hosting

**Solution:** Ensure `dist` folder is in Publish directory
- Vercel: Auto-detected ✓
- Netlify: Set to `dist` ✓

### Fonts not loading

**Solution:** Google Fonts URL is embedded in CSS, should work automatically

---

## Next Steps

1. **Deploy Now** using Option 1 or 2 above
2. **Test thoroughly** on the live site
3. **Share your URL** with users
4. **Monitor performance** using hosting provider's analytics
5. **Plan for future features** (password reset, bookings, payments)

---

## Cost Breakdown

| Provider | Cost | Features |
|----------|------|----------|
| Vercel | Free | 100 GB bandwidth, unlimited deployments, auto HTTPS |
| Netlify | Free | 300 minutes build/month, unlimited deployments, auto HTTPS |
| GitHub Pages | Free | Limited, requires setup, no serverless functions |

---

## Questions?

If deployment fails:
1. Check console errors (F12 in browser)
2. Check hosting provider logs
3. Verify environment variables are set
4. Ensure `.env.local` is in `.gitignore`
5. Try `bun run build` locally first

**You're all set!** Your project is production-ready. 🚀
