import React from 'react'
import { Target, Lightbulb, BookOpen, Zap } from 'lucide-react'

function About() {
  const features = [
    {
      icon: Target,
      title: 'Problem Solver',
      description: 'I enjoy developing practical solutions to real-world problems using technology.'
    },
    {
      icon: Lightbulb,
      title: 'Continuous Learner',
      description: 'Always exploring new technologies and improving my technical skills through projects.'
    },
    {
      icon: BookOpen,
      title: 'Full Stack Developer',
      description: 'Hands-on experience with modern web technologies like React, Node.js, and MongoDB.'
    },
    {
      icon: Zap,
      title: 'AI & ML Enthusiast',
      description: 'Passionate about artificial intelligence and building intelligent systems.'
    }
  ]

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-blue">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">About Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-orange to-orange-light mx-auto rounded-full"></div>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left - Text Content */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">AI & Data Science Student | Aspiring Full Stack Developer</h3>
            
            <p className="text-gray-300 mb-4 leading-relaxed">
              I'm a B.Tech student in Artificial Intelligence and Data Science at Syed Ammal Engineering College, 
              graduating in 2027. With a CGPA of 8.2, I've developed a strong foundation in both theoretical concepts 
              and practical implementation.
            </p>

            <p className="text-gray-300 mb-4 leading-relaxed">
              My journey in tech began with web development, where I discovered my passion for building interactive, 
              user-friendly applications. I've expanded my expertise to include machine learning and AI technologies, 
              combining both areas to create intelligent web solutions.
            </p>

            <p className="text-gray-300 mb-6 leading-relaxed">
              I believe in the power of technology to solve real problems and I'm committed to continuous learning 
              and growth in this ever-evolving field.
            </p>

            <div className="space-y-3">
              <p className="text-gray-300"><span className="text-orange font-semibold">Education:</span> B.Tech - Artificial Intelligence & Data Science</p>
              <p className="text-gray-300"><span className="text-orange font-semibold">College:</span> Syed Ammal Engineering College</p>
              <p className="text-gray-300"><span className="text-orange font-semibold">Graduation:</span> 2027</p>
              <p className="text-gray-300"><span className="text-orange font-semibold">CGPA:</span> 8.2</p>
              <p className="text-gray-300"><span className="text-orange font-semibold">Location:</span> Tamil Nadu, India</p>
            </div>
          </div>

          {/* Right - Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="glass p-6 rounded-xl hover:border-orange/50 hover:bg-orange/5 transition-all duration-300 group"
                >
                  <div className="p-3 bg-orange/20 rounded-lg w-fit mb-4 group-hover:bg-orange/30 transition-colors">
                    <Icon className="text-orange" size={24} />
                  </div>
                  <h4 className="text-white font-semibold mb-2">{feature.title}</h4>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
