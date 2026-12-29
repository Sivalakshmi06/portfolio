import React, { useState } from 'react'
import { ExternalLink, Github, Calendar } from 'lucide-react'
import ProjectCard from './ProjectCard'

function Projects() {
  const [selectedTech, setSelectedTech] = useState('All')

  const projects = [
    {
      id: 1,
      title: 'BookNest – Digital Book Discovery & Personal Library',
      description: 'A digital book discovery and personal library application that allows readers to browse books, search by title and other details, view book information, save books, mark favorites, and track reading progress. It also provides available online reading resources, purchase information, similar books, and catalog ratings.',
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

  const allTechs = ['All', ...new Set(projects.flatMap(p => p.technologies))]

  const filteredProjects = selectedTech === 'All'
    ? projects
    : projects.filter(p => p.technologies.includes(selectedTech))

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-navy">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Projects</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-orange to-orange-light mx-auto rounded-full"></div>
        </div>

        {/* Technology Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {allTechs.map((tech) => (
            <button
              key={tech}
              onClick={() => setSelectedTech(tech)}
              className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedTech === tech
                  ? 'bg-orange text-white shadow-lg shadow-orange/50'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {tech}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No projects found for the selected technology.</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Projects
