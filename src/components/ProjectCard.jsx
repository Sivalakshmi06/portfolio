import React from 'react'
import { ExternalLink, Github } from 'lucide-react'

function ProjectCard({ project }) {
  const isOngoing = project.status.includes('Ongoing')

  return (
    <div className="glass rounded-xl overflow-hidden hover:border-orange/50 hover:bg-orange/5 transition-all duration-300 group flex flex-col h-full">
      {/* Image Section */}
      <div className="relative overflow-hidden h-48 bg-gradient-to-br from-orange/10 to-orange-light/10">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-transparent to-transparent"></div>

        {/* Status Badge */}
        <div className="absolute top-4 right-4">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
            isOngoing
              ? 'bg-blue-500/80 text-white'
              : 'bg-green-500/80 text-white'
          }`}>
            {project.status}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange transition-colors">
          {project.title}
        </h3>

        <p className="text-gray-400 text-sm mb-4 leading-relaxed flex-grow">
          {project.description}
        </p>

        {/* Features */}
        <div className="mb-4">
          <p className="text-orange text-xs font-semibold mb-2 uppercase tracking-wide">Key Features</p>
          <ul className="grid grid-cols-2 gap-1">
            {project.features.slice(0, 4).map((feature, idx) => (
              <li key={idx} className="text-xs text-gray-300 flex items-center gap-1">
                <span className="text-orange">•</span> {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-orange/20 text-orange text-xs rounded-full font-medium hover:bg-orange/30 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-orange/20 text-orange rounded-lg hover:bg-orange hover:text-white transition-all duration-300 font-semibold group/btn"
          >
            <Github size={18} />
            <span>Code</span>
          </a>

          {!isOngoing && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-orange text-white rounded-lg hover:bg-orange-light transition-all duration-300 font-semibold"
            >
              <ExternalLink size={18} />
              <span>Live Demo</span>
            </a>
          )}

          {isOngoing && (
            <button
              disabled
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-500/30 text-gray-400 rounded-lg cursor-not-allowed font-semibold"
              title="Project is still in progress"
            >
              <ExternalLink size={18} />
              <span>In Progress</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
