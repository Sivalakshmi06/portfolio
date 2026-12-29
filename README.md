# Sivalakshmi P - Professional Portfolio

A modern, responsive, and professional portfolio website showcasing AI/Data Science projects, full-stack development skills, and functional contact integration.

**Live Portfolio**: [View on GitHub Pages](#) | **Built with**: React.js, Tailwind CSS, Vite

---

## 👋 About Me

I am **Sivalakshmi P**, an AI & Data Science student at Syed Ammal Engineering College (graduating 2027) with a CGPA of 8.2. I am passionate about full-stack web development, artificial intelligence, and machine learning. I enjoy creating practical applications, exploring new technologies, and developing solutions to real-world problems.

**Location**: Ramanathapuram, Tamil Nadu, India

---

## ✨ Portfolio Features

### 🎨 Modern Design
- Dark navy theme (#0a0d12) with vibrant orange accents (#ff6b35)
- Glassmorphism effects for premium look
- Smooth animations and transitions
- Fully responsive (mobile, tablet, desktop)

### 📱 Responsive Layout
- Mobile-first design approach
- Hamburger menu on mobile
- Adaptive grid layouts
- Touch-friendly buttons

### 🎯 Key Sections

**Hero Section**
- Professional introduction with your name
- Clear title and bio
- Call-to-action buttons (View Projects, Download Resume, Contact Me)
- Clickable GitHub and LinkedIn icons

**About Me**
- Personal introduction
- Education details (B.Tech AI & DS)
- Feature cards highlighting strengths
- Problem-solving mindset

**Technical Skills**
- 7 skill categories with 20+ technologies
- Interactive category filtering
- Organized by: Frontend, Backend, Database, Programming, AI & ML, Tools

**Featured Projects** (4 Projects)
1. **BookNest** - Digital Book Discovery Platform (React, Node.js, MongoDB)
2. **Real-Time Ransomware Detection** - ML/DL Project (Python, Transformer)
3. **Fake News Detection System** - AI/NLP Application (Python, React)
4. **Bail Management System** - Full Stack App (React, Node.js, MongoDB)

Each project displays:
- Project description
- Technology stack
- Key features
- GitHub repository link
- Live demo link (if available)

**Education Section**
- Degree: B.Tech AI & Data Science
- College: Syed Ammal Engineering College
- CGPA: 8.2
- Graduation: 2027

**Contact Section** (4 Functional Cards)
- **Email**: psiva062006@gmail.com (clickable - opens mail app)
- **Phone**: 89034 34801 (clickable - opens phone dialer)
- **GitHub**: https://github.com/Sivalakshmi06 (opens in new tab)
- **LinkedIn**: https://linkedin.com/in/SivaLakshmi (opens in new tab)
- Contact form with validation

**Footer**
- Quick navigation links
- Social media links (all functional)
- Contact information
- Copyright notice

🔧 **Technologies Used**
- React.js 18
- Tailwind CSS
- Vite (build tool)
- Lucide React (icons)

---

## 📚 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Sivalakshmi06/portfolio.git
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

The portfolio will open automatically at `http://localhost:3000`

### Build for Production

Create an optimized production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

---

## 📂 Project Structure

```
Portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar
│   │   ├── Hero.jsx            # Hero section
│   │   ├── About.jsx           # About me
│   │   ├── Skills.jsx          # Technical skills
│   │   ├── Projects.jsx        # Projects grid
│   │   ├── ProjectCard.jsx     # Project card
│   │   ├── Education.jsx       # Education
│   │   ├── Contact.jsx         # Contact form
│   │   ├── Footer.jsx          # Footer
│   │   └── BackToTop.jsx       # Back to top button
│   ├── App.jsx                 # Main app
│   ├── config.js               # Configuration
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html                  # HTML entry
├── vite.config.js              # Vite config
├── tailwind.config.js          # Tailwind config
├── postcss.config.js           # PostCSS config
├── package.json                # Dependencies
└── README.md                   # This file
```

---

## 🎨 Customization

### Update Personal Information

Edit `src/config.js`:
```javascript
export const personalInfo = {
  name: 'Your Name',
  role: 'Your Title',
  email: 'your.email@example.com',
  phone: '+91 XXXXXXXXXX',
  location: 'Your Location',
  social: {
    github: 'https://github.com/your-username',
    linkedin: 'https://linkedin.com/in/your-profile',
  }
}
```

### Add or Update Projects

Edit `src/components/Projects.jsx` - modify the projects array:
```javascript
{
  id: 1,
  title: 'Your Project',
  description: 'Project description...',
  technologies: ['React', 'Node.js', 'MongoDB'],
  features: ['Feature 1', 'Feature 2'],
  image: 'image-url',
  github: 'https://github.com/username/repo',
  liveDemo: 'https://live-url.com',
  status: 'Completed'
}
```

### Change Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  orange: '#ff6b35',      // Primary accent
  'orange-light': '#ff8c5a', // Hover color
}
```

### Add Profile Photo

1. Place image in `public/` folder
2. Update `src/components/Hero.jsx`
3. Replace placeholder with your image

---

## 📞 Contact Information

- **Email**: psiva062006@gmail.com (clickable - opens mail app)
- **Phone**: 89034 34801 (clickable - opens phone dialer)
- **GitHub**: https://github.com/Sivalakshmi06
- **LinkedIn**: https://linkedin.com/in/SivaLakshmi
- **Location**: Ramanathapuram, Tamil Nadu, India

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Visit https://vercel.com
3. Import your repository
4. Click Deploy
5. Done! Your portfolio is live

### Deploy to Netlify

1. Run `npm run build`
2. Visit https://netlify.com
3. Drag & drop the `dist` folder
4. Done!

### Deploy to GitHub Pages

1. Update `vite.config.js` with your repo name
2. Run `npm run build`
3. Push dist folder to GitHub

For detailed instructions, see [DEPLOYMENT.md](DEPLOYMENT.md)

---

## 🧪 Testing

### Browser Testing
- Open `http://localhost:3000/`
- Test all navigation links
- Click all buttons
- Verify contact links work
- Test form validation

### Mobile Testing
1. Press F12 (DevTools)
2. Click device icon
3. Select mobile device
4. Test all features

### Cross-Browser Testing
- Chrome ✅
- Firefox ✅
- Safari ✅
- Edge ✅

---

## 📊 Build Statistics

- **JavaScript Bundle**: 178KB (54KB gzipped)
- **CSS Bundle**: 20.14KB (4.32KB gzipped)
- **Total Gzipped**: 58.5KB
- **Build Time**: ~4-5 seconds
- **Modules**: 1361 transformed

---

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run preview  # Preview production build
npm install      # Install dependencies
npm audit        # Check vulnerabilities
```

---

## 🎯 Key Features Implemented

✅ Fully responsive design  
✅ Dark theme with orange accents  
✅ Smooth scroll navigation  
✅ Project filtering by technology  
✅ Contact form with validation  
✅ Functional contact links (email, phone, GitHub, LinkedIn)  
✅ Back-to-top button  
✅ Mobile hamburger menu  
✅ Glassmorphism effects  
✅ Hover animations  
✅ SEO optimized  
✅ Performance optimized  

---

## 📚 Documentation

- [START_HERE.md](START_HERE.md) - Quick start guide
- [QUICKSTART.md](QUICKSTART.md) - Quick setup
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment options
- [TESTING_CHECKLIST.md](TESTING_CHECKLIST.md) - Testing guide
- [PORTFOLIO_FEATURES.md](PORTFOLIO_FEATURES.md) - Feature details
- [FILES_OVERVIEW.md](FILES_OVERVIEW.md) - File structure

---

## 🎓 Education

- **Degree**: Bachelor of Technology (B.Tech)
- **Field**: Artificial Intelligence and Data Science
- **College**: Syed Ammal Engineering College
- **CGPA**: 8.2/10.0
- **Graduation**: 2027

---

## 💼 Technical Skills

**Frontend**: HTML, CSS, JavaScript, React.js  
**Backend**: Node.js, Express.js, REST APIs  
**Database**: MongoDB, MySQL  
**Programming**: Python, Java Basics  
**AI & ML**: Machine Learning, Scikit-learn, NLP, Deep Learning  
**Tools**: Git, GitHub, VS Code, Postman, MongoDB Compass, Figma

---

## 🤝 Contributing

This is a personal portfolio. Feel free to fork and customize for your own use!

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🙏 Acknowledgments

- Built with React.js and Tailwind CSS
- Icons by Lucide React
- Vite for fast builds
- GitHub for version control

---

## 📞 Get In Touch

Have feedback or want to collaborate? Feel free to reach out!

- **Email**: psiva062006@gmail.com
- **GitHub**: https://github.com/Sivalakshmi06
- **LinkedIn**: https://linkedin.com/in/SivaLakshmi

---

**Made with ❤️ by Sivalakshmi P**

Last Updated: December 2026

---

**Made with ❤️ by Sivalakshmi**

Last Updated: December 2026
