# Quick Start Guide - Sivalakshmi Portfolio

Welcome! Here's how to get your portfolio up and running in minutes.

## 1️⃣ Initial Setup (One-time)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The portfolio will open automatically at `http://localhost:3000`

## 2️⃣ Customize Your Information

### Update Personal Details
Edit `src/config.js` with your information:
- Name, email, phone, location
- GitHub and LinkedIn profiles
- Resume PDF path
- Education details
- Skills and projects

### Quick Updates Without Coding

**Update in Hero Section:**
- Open `src/components/Hero.jsx`
- Find your name, title, and buttons
- Replace placeholder text

**Update Contact Info:**
- Open `src/components/Contact.jsx`
- Update email, phone, LinkedIn, GitHub links

**Update Projects:**
- Edit the projects array in `src/components/Projects.jsx`
- Add project details, images, and links

## 3️⃣ Add Your Profile Image

1. Place your photo in the `public` folder (e.g., `public/profile.jpg`)
2. Open `src/components/Hero.jsx`
3. Replace the placeholder with:
```jsx
<img
  src="/profile.jpg"
  alt="Sivalakshmi"
  className="w-full h-full object-cover rounded-xl"
/>
```

## 4️⃣ Add Your Resume

1. Place your resume PDF in the `public` folder (e.g., `public/resume.pdf`)
2. Open `src/components/Hero.jsx`
3. Update the download button:
```jsx
<a href="/resume.pdf" download="Sivalakshmi_Resume.pdf">
```

## 5️⃣ Build for Production

When ready to deploy:

```bash
npm run build
```

This creates a `dist` folder with optimized files.

## 6️⃣ Deploy Your Portfolio

### Option 1: Vercel (Easiest - Recommended)
1. Push code to GitHub
2. Visit https://vercel.com
3. Import your repository
4. Done! Automatic deployments on each push

### Option 2: Netlify
1. Run `npm run build`
2. Visit https://netlify.com
3. Drag & drop the `dist` folder
4. Done!

### Option 3: GitHub Pages
```bash
npm run build
# Push dist folder to GitHub
```

## 🎨 Customize Colors

Edit `tailwind.config.js`:

```js
colors: {
  navy: '#0f1419',      // Background
  orange: '#ff6b35',    // Primary color
  'orange-light': '#ff8c5a', // Hover color
}
```

## 📝 Key Files to Edit

| File | Purpose |
|------|---------|
| `src/config.js` | All personal information |
| `src/components/Hero.jsx` | Name, title, profile image |
| `src/components/About.jsx` | About me section |
| `src/components/Skills.jsx` | Technical skills |
| `src/components/Projects.jsx` | Your projects |
| `src/components/Contact.jsx` | Contact information |
| `tailwind.config.js` | Colors and styling |

## ✅ Pre-Deployment Checklist

- [ ] Update all personal information
- [ ] Add profile image
- [ ] Add resume PDF
- [ ] Update project details with real links
- [ ] Add GitHub and LinkedIn URLs
- [ ] Test all links work (click every button)
- [ ] Test on mobile (Chrome DevTools)
- [ ] Check for console errors (F12)
- [ ] Update email in contact form
- [ ] Add meta description in `index.html`

## 🚀 Useful Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Check for security vulnerabilities
npm audit
```

## 📱 Responsive Testing

Test on different screen sizes:
1. Desktop (1920x1080)
2. Tablet (768x1024)
3. Mobile (375x667)

Use Chrome DevTools (F12) to test.

## 🔗 Deployment Links

- **Vercel**: https://vercel.com
- **Netlify**: https://netlify.com
- **GitHub Pages**: https://pages.github.com

## ❓ Troubleshooting

**Port 3000 in use?**
- Vite will automatically use next available port

**Build errors?**
```bash
rm -rf node_modules
npm install
npm run build
```

**Components not updating?**
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Vite has fast refresh built-in

## 📧 Enable Contact Form Emails

The form currently validates but doesn't send emails. To enable:

1. Sign up at https://formspree.io
2. Create a new form with your email
3. Update `Contact.jsx` with Formspree endpoint

Or use EmailJS (alternative):
1. Sign up at https://www.emailjs.com
2. Follow their React integration guide
3. Update `Contact.jsx`

## 🎯 Next Steps

1. Update `src/config.js` with your info
2. Run `npm run dev`
3. Test everything
4. Build: `npm run build`
5. Deploy to Vercel/Netlify
6. Share with recruiters!

## 📞 Support Resources

- React Docs: https://react.dev
- Tailwind CSS: https://tailwindcss.com
- Vite: https://vitejs.dev
- Lucide Icons: https://lucide.dev

---

**You're all set! Happy coding! 🚀**
