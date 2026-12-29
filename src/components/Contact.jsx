import React, { useState } from 'react'
import { Mail, Phone, Linkedin, Github } from 'lucide-react'
import { personalInfo } from '../config'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }

    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validateForm()

    if (Object.keys(newErrors).length === 0) {
      // Here you would normally send the data to a backend service
      console.log('Form submitted:', formData)
      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })

      // Reset success message after 3 seconds
      setTimeout(() => setSubmitted(false), 3000)
    } else {
      setErrors(newErrors)
    }
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-navy">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Let's Connect</h2>
          <p className="text-gray-400 text-lg mb-2">Have an opportunity, project idea, or collaboration in mind? Feel free to contact me.</p>
          <div className="w-16 h-1 bg-gradient-to-r from-orange to-orange-light mx-auto rounded-full"></div>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          
          {/* Email Card */}
          <a
            href={`mailto:${personalInfo.email}`}
            className="glass p-6 rounded-xl hover:border-orange/50 hover:bg-orange/5 transition-all duration-300 group text-center cursor-pointer"
          >
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-orange/20 rounded-lg group-hover:bg-orange/30 transition-colors">
                <Mail className="text-orange" size={32} />
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange transition-colors">Email</h3>
            <p className="text-gray-400 mb-4 break-all">{personalInfo.email}</p>
            <button className="w-full px-4 py-2 bg-orange text-white rounded-lg hover:bg-orange-light transition-all duration-300 font-semibold group-hover:scale-105">
              Send Email
            </button>
          </a>

          {/* Phone Card */}
          <a
            href={`tel:${personalInfo.phone}`}
            className="glass p-6 rounded-xl hover:border-orange/50 hover:bg-orange/5 transition-all duration-300 group text-center cursor-pointer"
          >
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-orange/20 rounded-lg group-hover:bg-orange/30 transition-colors">
                <Phone className="text-orange" size={32} />
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange transition-colors">Phone</h3>
            <p className="text-gray-400 mb-4">{personalInfo.phoneDisplay}</p>
            <button className="w-full px-4 py-2 bg-orange text-white rounded-lg hover:bg-orange-light transition-all duration-300 font-semibold group-hover:scale-105">
              Call Me
            </button>
          </a>

          {/* LinkedIn Card */}
          <a
            href={personalInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="glass p-6 rounded-xl hover:border-orange/50 hover:bg-orange/5 transition-all duration-300 group text-center cursor-pointer"
          >
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-orange/20 rounded-lg group-hover:bg-orange/30 transition-colors">
                <Linkedin className="text-orange" size={32} />
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange transition-colors">LinkedIn</h3>
            <p className="text-gray-400 mb-4">My LinkedIn Profile</p>
            <button className="w-full px-4 py-2 bg-orange text-white rounded-lg hover:bg-orange-light transition-all duration-300 font-semibold group-hover:scale-105">
              Connect on LinkedIn
            </button>
          </a>

          {/* GitHub Card */}
          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass p-6 rounded-xl hover:border-orange/50 hover:bg-orange/5 transition-all duration-300 group text-center cursor-pointer"
          >
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-orange/20 rounded-lg group-hover:bg-orange/30 transition-colors">
                <Github className="text-orange" size={32} />
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange transition-colors">GitHub</h3>
            <p className="text-gray-400 mb-4">My GitHub Profile</p>
            <button className="w-full px-4 py-2 bg-orange text-white rounded-lg hover:bg-orange-light transition-all duration-300 font-semibold group-hover:scale-105">
              Visit GitHub
            </button>
          </a>

        </div>

        {/* Contact Form Section */}
        <div className="glass p-8 rounded-xl mb-8">
          <h3 className="text-2xl font-bold text-white mb-8">Send Me a Message</h3>

          {submitted && (
            <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 text-green-400 rounded-lg">
              ✓ Thank you for your message! I'll get back to you soon.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-white font-semibold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 glass rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange/50 transition-all duration-300 ${
                    errors.name ? 'border-red-500' : ''
                  }`}
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="text-red-400 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-white font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 glass rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange/50 transition-all duration-300 ${
                    errors.email ? 'border-red-500' : ''
                  }`}
                  placeholder="your.email@example.com"
                />
                {errors.email && (
                  <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                )}
              </div>
            </div>

            {/* Subject Field */}
            <div>
              <label htmlFor="subject" className="block text-white font-semibold mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className={`w-full px-4 py-3 glass rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange/50 transition-all duration-300 ${
                  errors.subject ? 'border-red-500' : ''
                }`}
                placeholder="Subject of your message"
              />
              {errors.subject && (
                <p className="text-red-400 text-sm mt-1">{errors.subject}</p>
              )}
            </div>

            {/* Message Field */}
            <div>
              <label htmlFor="message" className="block text-white font-semibold mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                className={`w-full px-4 py-3 glass rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange/50 transition-all duration-300 resize-none ${
                  errors.message ? 'border-red-500' : ''
                }`}
                placeholder="Your message here..."
              ></textarea>
              {errors.message && (
                <p className="text-red-400 text-sm mt-1">{errors.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full btn-primary flex items-center justify-center gap-2"
            >
              <Mail size={20} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
