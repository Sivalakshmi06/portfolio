// Portfolio Configuration
// Update this file with your personal information

export const personalInfo = {
  name: 'Sivalakshmi P',
  role: 'AI & Data Science Student | Aspiring Full Stack Developer',
  email: 'psiva062006@gmail.com',
  phone: '+918903434801',
  phoneDisplay: '89034 34801',
  location: 'Ramanathapuram, Tamil Nadu, India',
  bio: 'I am a B.Tech Artificial Intelligence and Data Science student passionate about full-stack web development, artificial intelligence, and machine learning. I enjoy creating practical applications, exploring new technologies, and developing solutions to real-world problems.',
  
  social: {
    github: 'https://github.com/Sivalakshmi06',
    linkedin: 'https://linkedin.com/in/SivaLakshmi',
  },
  
  resume: '/resume.pdf' // Add your resume PDF to public folder
}

export const education = {
  degree: 'Bachelor of Technology',
  field: 'Artificial Intelligence and Data Science',
  college: 'Syed Ammal Engineering College',
  startYear: 2023,
  endYear: 2027,
  cgpa: 8.2,
  location: 'Tamil Nadu, India'
}

export const skills = {
  Frontend: ['HTML', 'CSS', 'JavaScript', 'React.js'],
  Backend: ['Node.js', 'Express.js', 'REST APIs'],
  Database: ['MongoDB', 'MySQL'],
  Programming: ['Python', 'Java Basics'],
  'AI & Machine Learning': ['Machine Learning', 'Scikit-learn', 'NLP', 'Deep Learning Fundamentals'],
  Tools: ['Git', 'GitHub', 'VS Code', 'Postman', 'MongoDB Compass', 'Figma', 'Canva']
}

export const projects = [
  {
    id: 1,
    title: 'BookNest – Digital Book Discovery & Personal Library',
    description: 'A digital book discovery and personal library application that allows readers to browse books, search by title and other details, view book information, save books, mark favorites, and track reading progress.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'User authentication',
      'Book discovery and search',
      'Book details',
      'Personal library',
      'Favorites and reading progress',
      'Online reading resources',
      'Similar book recommendations'
    ],
    image: 'https://via.placeholder.com/400x250?text=BookNest+Project',
    github: 'https://github.com',
    liveDemo: 'https://example.com',
    status: 'Completed'
  },
  {
    id: 2,
    title: 'Real-Time Ransomware Detection Using Lightweight Temporal Transformer',
    description: 'A cybersecurity project designed to detect ransomware activity in real time by monitoring file system events and analyzing temporal patterns using a lightweight transformer-based model.',
    technologies: ['Python', 'Machine Learning', 'Deep Learning', 'Temporal Transformer'],
    features: [
      'Real-time file activity monitoring',
      'Feature extraction',
      'Temporal sequence analysis',
      'Ransomware detection',
      'Risk score generation',
      'First affected file identification',
      'Attack timeline visualization'
    ],
    image: 'https://via.placeholder.com/400x250?text=Ransomware+Detection',
    github: 'https://github.com',
    liveDemo: '#',
    status: 'Ongoing - Final Year Project'
  },
  {
    id: 3,
    title: 'Fake News Detection System',
    description: 'An AI-powered application designed to identify potentially fake news articles using machine learning and natural language processing techniques.',
    technologies: ['Python', 'Machine Learning', 'NLP', 'React.js', 'MongoDB'],
    features: [
      'News text input',
      'Text preprocessing',
      'Machine learning-based prediction',
      'Fake or real classification',
      'User-friendly interface'
    ],
    image: 'https://via.placeholder.com/400x250?text=Fake+News+Detection',
    github: 'https://github.com',
    liveDemo: 'https://example.com',
    status: 'Completed'
  },
  {
    id: 4,
    title: 'Bail Management System',
    description: 'A role-based web application designed to manage bail-related information and provide separate access for administrators, judges, lawyers, and clients.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'Role-based authentication',
      'Administrator dashboard',
      'Judge approval workflow',
      'Lawyer and client access',
      'Centralized data management'
    ],
    image: 'https://via.placeholder.com/400x250?text=Bail+Management+System',
    github: 'https://github.com',
    liveDemo: 'https://example.com',
    status: 'Completed'
  }
]

export const achievements = [
  // Add your achievements here
  // Example:
  // {
  //   title: 'Hackathon Winner',
  //   description: 'Won XYZ Hackathon',
  //   date: '2024'
  // }
]
