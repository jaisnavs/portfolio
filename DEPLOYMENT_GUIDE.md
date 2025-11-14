# 🚀 Deployment Guide

This guide will help you deploy your portfolio to Netlify or Vercel.

## Prerequisites

- Git installed on your computer
- GitHub account
- Netlify or Vercel account (free)

## Option 1: Deploy to Netlify (Recommended)

### Method A: Using Netlify Dashboard

1. **Push to GitHub**
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```

2. **Deploy on Netlify**
   - Go to [https://app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose "GitHub" and authorize Netlify
   - Select your portfolio repository
   - Build settings are auto-detected from `netlify.toml`:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"
   - Your site will be live in 2-3 minutes!

3. **Custom Domain (Optional)**
   - In Netlify dashboard, go to "Domain settings"
   - Click "Add custom domain"
   - Follow instructions to configure DNS

### Method B: Using Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Deploy**
   ```bash
   cd portfolio
   netlify deploy --prod
   ```

## Option 2: Deploy to Vercel

### Method A: Using Vercel Dashboard

1. **Push to GitHub** (if not done already)
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [https://vercel.com](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Settings are auto-detected from `vercel.json`:
     - Framework Preset: Vite
     - Build Command: `npm run build`
     - Output Directory: `dist`
   - Click "Deploy"
   - Your site will be live in 1-2 minutes!

3. **Custom Domain (Optional)**
   - In Vercel dashboard, go to "Settings" → "Domains"
   - Add your custom domain
   - Follow DNS configuration instructions

### Method B: Using Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   cd portfolio
   vercel --prod
   ```

## 📝 Pre-Deployment Checklist

- [ ] Add your resume PDF to `public/resume/Jaisnav_S_Resume.pdf`
- [ ] Update all personal information in components
- [ ] Replace placeholder GitHub/demo links with actual URLs
- [ ] Test the site locally: `npm run dev`
- [ ] Build and preview: `npm run build && npm run preview`
- [ ] Verify all links work correctly
- [ ] Check responsive design on mobile
- [ ] Optimize images if any were added

## 🔧 Configuration Files

### netlify.toml
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### vercel.json
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

## 🌐 Custom Domain Setup

### For Netlify:
1. Go to Site settings → Domain management
2. Add custom domain
3. Configure DNS with your domain provider:
   ```
   Type: CNAME
   Name: www (or @)
   Value: your-site.netlify.app
   ```

### For Vercel:
1. Go to Project Settings → Domains
2. Add domain
3. Configure DNS:
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

## 🔄 Continuous Deployment

Both Netlify and Vercel support automatic deployments:

- **Push to main branch** → Automatic production deployment
- **Push to other branches** → Preview deployments
- **Pull requests** → Deploy previews for testing

## 📊 Performance Optimization

After deployment, check your site's performance:

1. **Lighthouse Score**
   - Open DevTools → Lighthouse
   - Run audit
   - Aim for 90+ scores

2. **Check Speed**
   - [PageSpeed Insights](https://pagespeed.web.dev/)
   - [GTmetrix](https://gtmetrix.com/)

## 🐛 Troubleshooting

### Build Fails

1. Check Node version (should be 18+):
   ```bash
   node --version
   ```

2. Clear cache and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. Test build locally:
   ```bash
   npm run build
   ```

### 404 Errors

- Ensure `netlify.toml` or `vercel.json` redirect rules are present
- Check that `dist` folder is being deployed, not `src`

### Slow Loading

- Optimize images (use WebP format)
- Enable gzip compression (automatic on Netlify/Vercel)
- Lazy load images and components

## 📱 Testing Your Deployed Site

1. **Cross-browser testing**
   - Chrome, Firefox, Safari, Edge
   
2. **Mobile testing**
   - iOS Safari, Chrome Mobile
   - Use Chrome DevTools device emulation

3. **Performance**
   - Test on 3G/4G connections
   - Check Time to Interactive (TTI)

## 🎉 You're Live!

Once deployed, share your portfolio:

- LinkedIn profile
- GitHub README
- Email signature
- Business cards
- Job applications

## 📞 Support

If you encounter issues:

- **Netlify**: [docs.netlify.com](https://docs.netlify.com)
- **Vercel**: [vercel.com/docs](https://vercel.com/docs)
- **Vite**: [vitejs.dev](https://vitejs.dev)

---

Good luck with your deployment! 🚀
