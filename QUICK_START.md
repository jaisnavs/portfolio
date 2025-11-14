# 🚀 Quick Start Guide

## Get Your Portfolio Running in 3 Steps!

### Step 1: Add Your Resume
```bash
# Place your resume PDF in the public folder
public/resume/Jaisnav_S_Resume.pdf
```

### Step 2: Start Development Server
```bash
npm run dev
```
Open browser to: http://localhost:5173

### Step 3: Build for Production
```bash
npm run build
```

---

## 📁 What's Included

✅ **10 Professional Components**
- Header with sticky navigation
- Hero section with animations
- About me with highlights
- Work experience at EESAN IT
- 6 detailed project showcases
- Comprehensive skills section
- Education details
- Coding profiles (GFG & LeetCode)
- Contact form
- Footer with social links

✅ **6 Featured Projects**
1. **Online Recruitment Fraud Detection** (BERT + SMOTE)
2. **Intelligent Job Testing Portal** (Full-Stack ML)
3. **Sales & Customer Funnel Dashboard** (Power BI)
4. **Weather Forecast Dashboard** (API Integration)
5. **Customer Segmentation** (K-Means Clustering)
6. **Home Price Prediction** (XGBoost)

✅ **Modern Tech Stack**
- React 18 + Vite
- Tailwind CSS
- Framer Motion animations
- Lucide Icons + React Icons
- Fully responsive design

✅ **Deployment Ready**
- Netlify configuration (netlify.toml)
- Vercel configuration (vercel.json)
- One-command deployment

---

## 🎨 Customization Tips

### Update Personal Info
Edit these files:
- `src/components/Hero.jsx` - Contact details
- `src/components/About.jsx` - About me text
- `src/components/Experience.jsx` - Work history
- `src/components/Projects.jsx` - Project details

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#3b82f6',  // Change this
    600: '#2563eb',  // And this
  }
}
```

### Add New Projects
In `src/components/Projects.jsx`, add to the `projects` array:
```javascript
{
  id: 7,
  title: 'Your New Project',
  category: 'Category',
  shortDesc: 'Short description',
  fullDesc: 'Full description',
  // ... more details
}
```

---

## 📤 Deploy to Production

### Netlify (Easiest)
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

### Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

### GitHub Pages (Alternative)
```bash
# Install gh-pages
npm install -g gh-pages

# Build and deploy
npm run build
gh-pages -d dist
```

---

## ✅ Pre-Launch Checklist

- [ ] Resume PDF added to `public/resume/`
- [ ] All personal info updated
- [ ] Project links verified
- [ ] Contact form tested
- [ ] Tested on mobile devices
- [ ] Build completes successfully: `npm run build`
- [ ] Preview looks good: `npm run preview`

---

## 🔗 Important Links

- **Development**: http://localhost:5173
- **Preview Build**: http://localhost:4173 (after `npm run preview`)
- **GitHub**: Push to your repository
- **Netlify**: https://app.netlify.com
- **Vercel**: https://vercel.com

---

## 💡 Tips for Success

1. **Add Real Project Links**: Update GitHub/demo URLs in Projects.jsx
2. **Optimize Images**: If you add project screenshots, compress them first
3. **Test Responsiveness**: Use Chrome DevTools device emulation
4. **Update Regularly**: Keep projects and skills current
5. **Share Widely**: LinkedIn, GitHub README, job applications

---

## 🆘 Need Help?

**Common Issues:**

❌ **Port already in use?**
```bash
# Kill process on port 5173
npx kill-port 5173
npm run dev
```

❌ **Build errors?**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

❌ **404 on deployment?**
- Check netlify.toml or vercel.json exists
- Verify build command outputs to `dist` folder

---

## 🎉 You're All Set!

Your professional portfolio is ready to showcase your amazing work!

**Next Steps:**
1. Run `npm run dev` to see it live
2. Customize the content
3. Add your resume PDF
4. Deploy to Netlify or Vercel
5. Share with the world!

Good luck! 🚀
