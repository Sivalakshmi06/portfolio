import React from 'react'
import { Calendar, MapPin, Award } from 'lucide-react'

function Education() {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Education & Achievements</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-orange to-orange-light mx-auto rounded-full"></div>
        </div>

        {/* Education */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8">Education</h3>
          <div className="glass p-8 rounded-xl hover:border-orange/50 transition-all duration-300">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
              <div>
                <h4 className="text-2xl font-bold text-white mb-2">Bachelor of Technology</h4>
                <p className="text-orange text-lg font-semibold mb-2">Artificial Intelligence and Data Science</p>
                <p className="text-gray-400 flex items-center gap-2">
                  <MapPin size={18} />
                  Syed Ammal Engineering College
                </p>
              </div>
              <div className="text-right">
                <p className="text-gray-300 flex items-center gap-2 justify-end mb-2">
                  <Calendar size={18} />
                  2023 - 2027
                </p>
              </div>
            </div>
            <div className="border-t border-orange/20 pt-4 mt-4">
              <div className="flex items-center gap-3 mb-2">
                <Award className="text-orange" size={20} />
                <span className="text-gray-300">
                  <span className="text-orange font-semibold">CGPA:</span> 8.2 / 10.0
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Strong academic foundation in AI, Data Science, Web Development, and Software Engineering
              </p>
            </div>
          </div>
        </div>

        {/* Achievements & Experience Section */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8">Achievements & Experience</h3>
          
          {/* Placeholder Message */}
          <div className="glass p-8 rounded-xl text-center border-2 border-dashed border-orange/30 hover:border-orange/50 transition-all duration-300">
            <p className="text-gray-400 text-lg mb-4">
              This section can be updated with:
            </p>
            <ul className="space-y-3 text-gray-300 text-left max-w-2xl mx-auto">
              <li className="flex items-start gap-3">
                <span className="text-orange font-bold">•</span>
                <span>Internship experiences and descriptions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange font-bold">•</span>
                <span>Certifications and training completed</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange font-bold">•</span>
                <span>Awards and recognition</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange font-bold">•</span>
                <span>Hackathon participation and wins</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange font-bold">•</span>
                <span>Publications and research work</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange font-bold">•</span>
                <span>Volunteer experiences</span>
              </li>
            </ul>
            <p className="text-orange font-semibold mt-6">
              Add your achievements as they come!
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
