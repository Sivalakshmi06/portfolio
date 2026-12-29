import React from 'react'
import { Github, Linkedin, Download, Mail, Phone } from 'lucide-react'
import { personalInfo } from '../config'

function Hero() {
  const handleContactClick = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center bg-gradient-to-b from-navy to-dark-blue">
      <div className="max-w-6xl mx-auto w-full">
        {/* Left Content - Full Width */}
        <div className="animate-slide-up text-center md:text-left">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-orange/20 text-orange rounded-full text-sm font-semibold">
              Welcome to my portfolio
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white leading-tight">
            Hi, I'm <span className="bg-gradient-to-r from-orange to-orange-light bg-clip-text text-transparent">{personalInfo.name}</span>
          </h1>

          <p className="text-xl text-gray-300 mb-4">
            {personalInfo.role}
          </p>

          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            {personalInfo.bio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button
              onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              View My Projects
            </button>
            <a
              href={personalInfo.resume}
              download="Sivalakshmi_Resume.pdf"
              className="btn-secondary text-center"
            >
              <Download className="inline mr-2" size={20} />
              Download My Resume
            </a>
            <button
              onClick={() => handleContactClick('contact')}
              className="btn-secondary text-center"
            >
              <Mail className="inline mr-2" size={20} />
              Contact Me
            </button>
          </div>

          {/* Social Links */}
          <div className="flex gap-6">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-orange/20 text-orange rounded-lg hover:bg-orange hover:text-white transform hover:scale-110 transition-all duration-300"
              title="GitHub Profile"
            >
              <Github size={24} />
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-orange/20 text-orange rounded-lg hover:bg-orange hover:text-white transform hover:scale-110 transition-all duration-300"
              title="LinkedIn Profile"
            >
              <Linkedin size={24} />
            </a>
          </div>
        </div>


      </div>
    </section>
  )
}

export default Hero
