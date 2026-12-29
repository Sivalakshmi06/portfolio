# Sivalakshmi - Professional Portfolio

A modern, responsive, and professional portfolio website built with React.js and Tailwind CSS.

## Features

✨ **Modern Design**
- Dark navy background with vibrant orange accents
- Glassmorphism effects for a premium look
- Smooth animations and transitions
- Fully responsive on mobile, tablet, and desktop

📱 **Responsive Layout**
- Mobile-first design approach
- Optimized navigation for all devices
- Adaptive grid layouts

🎯 **Key Sections**
- **Hero Section** - Professional introduction with CTA buttons
- **About Me** - Detailed introduction and key highlights
- **Technical Skills** - Organized by category with filtering
- **Featured Projects** - Showcase of work with descriptions and links
- **Education** - Academic background and achievements
- **Contact** - Contact form with validation and social links
- **Footer** - Navigation and social media links

🔧 **Technologies Used**
- React.js 18
- Tailwind CSS
- Vite (build tool)
- Lucide React (icons)

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd Portfolio
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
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

## Customization Guide

### Update Personal Information

1. **Hero Section** (`src/components/Hero.jsx`)
   - Update your name and title
   - Add your GitHub and LinkedIn URLs
   - Add your resume PDF file

2. **About Section** (`src/components/About.jsx`)
   - Update education details
   - Modify the professional summary
   - Adjust personal information

3. **Contact Section** (`src/components/Contact.jsx`)
   - Update email address
   - Add phone number
   - Update social media links
   - Configure form backend (currently shows validation only)

### Add or Update Projects

Edit `src/components/Projects.jsx`:

```jsx
{
  id: 1,
  title: 'Project Name',
  description: 'Project description...',
  technologies: ['React', 'Node.js', 'MongoDB'],
  features: ['Feature 1', 'Feature 2'],
  image: 'image-url',
  github: 'https://github.com/username/repo',
  liveDemo: 'https://live-demo-url.com',
  status: 'Completed'
}
```

### Customize Colors

Edit `tailwind.config.js`:

```js
colors: {
  navy: '#0f1419',      // Background color
  orange: '#ff6b35',    // Primary accent
  'orange-light': '#ff8c5a', // Secondary accent
}
```

### Add Profile Image

Replace the placeholder in `src/components/Hero.jsx`:

```jsx
<img
  src="path-to-your-image.jpg"
  alt="Your Name"
  className="w-full h-full object-cover rounded-xl"
/>
```

## Project Structure

```
Portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          - Navigation bar
│   │   ├── Hero.jsx            - Hero section
│   │   ├── About.jsx           - About me section
│   │   ├── Skills.jsx          - Technical skills
│   │   ├── Projects.jsx        - Featured projects
│   │   ├── ProjectCard.jsx     - Project card component
│   │   ├── Education.jsx       - Education section
│   │   ├── Contact.jsx         - Contact form
│   │   ├── Footer.jsx          - Footer
│   │   └── BackToTop.jsx       - Back to top button
│   ├── App.jsx                 - Main app component
│   ├── main.jsx                - React entry point
│   └── index.css               - Global styles
├── index.html                  - HTML entry point
├── vite.config.js              - Vite configuration
├── tailwind.config.js          - Tailwind CSS configuration
├── package.json                - Dependencies
└── README.md                   - This file
```

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- **Optimized Build**: ~54KB gzipped JavaScript
- **Fast Loading**: Vite provides instant HMR during development
- **Tailwind CSS**: Automatic CSS purging removes unused styles
- **Icons**: Lucide React provides lightweight SVG icons

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect to Vercel: https://vercel.com
3. Import the repository
4. Deploy automatically

### Deploy to Netlify

1. Run `npm run build`
2. Connect to Netlify: https://netlify.com
3. Drag and drop the `dist` folder or connect your GitHub repo
4. Deploy automatically

### Manual Deployment

1. Build the project: `npm run build`
2. Upload the `dist` folder to your hosting provider
3. Configure your server to serve `index.html` for all routes

## Tips for Job Applications

✅ **Before Sharing with Recruiters:**
- Replace all placeholder URLs with real links
- Add your actual contact information
- Update the resume download link
- Ensure all project links work
- Test on mobile devices
- Fix any console errors
- Add a favicon (replace vite.svg)

✅ **SEO Optimization:**
- Meta tags are already configured
- Use semantic HTML
- Mobile-friendly design
- Fast loading times

## Support & Troubleshooting

### Port Already in Use
If port 3000 is already in use, Vite will use the next available port automatically.

### Build Errors
Clear the cache and reinstall:
```bash
rm -rf node_modules
npm install
npm run build
```

### Form Not Sending
The contact form validates client-side. To enable email sending:
1. Use EmailJS, Formspree, or similar service
2. Update the `handleSubmit` function in `Contact.jsx`
3. Add the service key to environment variables

## Future Enhancements

- Add blog section
- Implement dark/light theme toggle
- Add more project filters
- Create admin panel for easy updates
- Add testimonials section
- Implement email notifications for contact form
- Add animations on scroll
- SEO optimization

## License

This portfolio template is free to use and modify for personal use.

## Contributing

Feel free to fork this repository and customize it for your own use!

---

**Made with ❤️ by Sivalakshmi**

Last Updated: December 2026
