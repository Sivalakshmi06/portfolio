import React, { useState } from 'react'

function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('Frontend')

  const skillsData = {
    Frontend: ['HTML', 'CSS', 'JavaScript', 'React.js'],
    Backend: ['Node.js', 'Express.js', 'REST APIs'],
    Database: ['MongoDB', 'MySQL'],
    Programming: ['Python', 'Java Basics'],
    'AI & Machine Learning': ['Machine Learning', 'Scikit-learn', 'NLP', 'Deep Learning Fundamentals'],
    Tools: ['Git', 'GitHub', 'VS Code', 'Postman', 'MongoDB Compass', 'Figma', 'Canva']
  }

  const categories = Object.keys(skillsData)

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-navy to-dark-blue-light">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Technical Skills</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-orange to-orange-light mx-auto rounded-full"></div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-orange text-white shadow-lg shadow-orange/50'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {skillsData[selectedCategory].map((skill, index) => (
            <div
              key={index}
              className="glass p-6 rounded-xl hover:border-orange/50 hover:bg-orange/10 transform hover:scale-105 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange/20 rounded-lg flex items-center justify-center group-hover:bg-orange/30 transition-colors">
                  <span className="text-orange font-bold text-lg">•</span>
                </div>
                <span className="text-lg font-semibold text-white group-hover:text-orange transition-colors">
                  {skill}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Skills Overview */}
        <div className="glass p-8 rounded-xl">
          <h3 className="text-2xl font-bold text-white mb-6">Skills Overview</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-orange font-semibold mb-4 text-lg">Development Stack</h4>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center gap-2">
                  <span className="text-orange">►</span> Full-stack web development with React, Node.js, and Express
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange">►</span> RESTful API design and implementation
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange">►</span> Database design and management (MongoDB, MySQL)
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange">►</span> Responsive UI/UX with modern web technologies
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-orange font-semibold mb-4 text-lg">AI & Data Science</h4>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center gap-2">
                  <span className="text-orange">►</span> Machine learning model development and deployment
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange">►</span> Natural Language Processing (NLP) applications
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange">►</span> Deep learning fundamentals and frameworks
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange">►</span> Data analysis and visualization
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
