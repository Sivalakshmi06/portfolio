import React from 'react'
import { Github, Linkedin, Mail, Heart, Phone } from 'lucide-react'
import { personalInfo } from '../config'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-navy-dark border-t border-orange/20 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <span className="text-2xl font-bold bg-gradient-to-r from-orange to-orange-light bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
            <p className="text-gray-400 mt-2">
              {personalInfo.role}
            </p>
            <p className="text-gray-500 text-sm mt-2">{personalInfo.location}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button
                  onClick={() => document.getElementById('hero').scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-orange transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-orange transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-orange transition-colors"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-orange transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Follow Me</h4>
            <div className="flex gap-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-3 bg-orange/20 text-orange rounded-lg hover:bg-orange hover:text-white transform hover:scale-110 transition-all duration-300"
                title="Send Email"
              >
                <Mail size={20} />
              </a>
              <a
                href={`tel:${personalInfo.phone}`}
                className="p-3 bg-orange/20 text-orange rounded-lg hover:bg-orange hover:text-white transform hover:scale-110 transition-all duration-300"
                title="Call Phone"
              >
                <Phone size={20} />
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-orange/20 text-orange rounded-lg hover:bg-orange hover:text-white transform hover:scale-110 transition-all duration-300"
                title="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-orange/20 text-orange rounded-lg hover:bg-orange hover:text-white transform hover:scale-110 transition-all duration-300"
                title="GitHub"
              >
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-orange/20 py-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center md:text-left">
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-gray-300 hover:text-orange transition-colors"
            >
              Email: {personalInfo.email}
            </a>
            <a
              href={`tel:${personalInfo.phone}`}
              className="text-gray-300 hover:text-orange transition-colors"
            >
              Phone: {personalInfo.phoneDisplay}
            </a>
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-orange transition-colors"
            >
              GitHub
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-orange transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-orange/20 pt-8">
          <p className="text-gray-400 flex items-center justify-center gap-2">
            Made with <Heart size={16} className="text-orange" /> by {personalInfo.name}
          </p>
          <p className="text-gray-500 text-sm mt-2 text-center">
            © {currentYear} {personalInfo.name}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
