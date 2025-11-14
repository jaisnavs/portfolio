# Jaisnav S - Professional Portfolio

A modern, responsive portfolio website showcasing my work as a Data Engineer, Machine Learning Engineer, and Deep Learning Specialist.

## 🚀 Features

- **Responsive Design**: Fully responsive across all devices
- **Modern UI/UX**: Built with React, Framer Motion, and Tailwind CSS
- **Project Showcases**: Detailed case studies of 6 major projects
- **Interactive Elements**: Smooth animations and transitions
- **Contact Form**: Get in touch directly through the portfolio
- **Resume Download**: One-click resume download functionality
- **Coding Profiles**: Links to GeeksforGeeks and LeetCode profiles
- **Performance Optimized**: Fast loading times and optimized assets

## 🛠️ Technologies Used

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React, React Icons
- **Deployment**: Netlify / Vercel

## 📂 Project Structure

```
portfolio/
├── public/
│   └── resume/
│       └── Jaisnav_S_Resume.pdf
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Education.jsx
│   │   ├── CodingProfiles.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── netlify.toml
└── vercel.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/jaisnavs/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📦 Deployment

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Build settings are already configured in `netlify.toml`
6. Click "Deploy site"

**Or use Netlify CLI:**

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Settings are pre-configured in `vercel.json`
6. Click "Deploy"

**Or use Vercel CLI:**

```bash
npm install -g vercel
vercel login
vercel --prod
```

## 📄 Adding Your Resume

Place your resume PDF in `public/resume/Jaisnav_S_Resume.pdf` to enable the download functionality.

## 🎨 Customization

### Colors

Edit the color scheme in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Your custom color palette
  }
}
```

### Content

Update personal information, projects, and experience in the respective component files under `src/components/`.

## 📊 Featured Projects

1. **Online Recruitment Fraud Detection** - BERT-based NLP system with SMOTE balancing
2. **Sales & Customer Funnel Dashboard** - Power BI analytics with live dashboard
3. **Weather Forecast & Air Quality Dashboard** - API integration with live dashboard
4. **Customer Segmentation** - K-Means clustering with elbow method
5. **Home Price Prediction** - XGBoost regression model with Flask deployment

## 📫 Contact

- **Email**: jaisnavs76@gmail.com
- **Phone**: +91 8072197533
- **LinkedIn**: [linkedin.com/in/jaisnav](https://linkedin.com/in/jaisnav)
- **GitHub**: [github.com/jaisnavs](https://github.com/jaisnavs)
- **GeeksforGeeks**: 120+ problems solved
- **LeetCode**: 80+ problems solved
- **Location**: Coimbatore, Tamil Nadu

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Framer Motion for smooth animations
- Tailwind CSS for styling
- Lucide React for beautiful icons
- Vite for fast development experience

---

Made with ❤️ by Jaisnav S
