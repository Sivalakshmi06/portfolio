import React from 'react'
import { ArrowUp } from 'lucide-react'

function BackToTop() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 p-4 bg-orange text-white rounded-full hover:bg-orange-light transform hover:scale-110 transition-all duration-300 shadow-lg shadow-orange/50 hover:shadow-orange/75 z-40 group"
      title="Back to top"
      aria-label="Back to top"
    >
      <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
    </button>
  )
}

export default BackToTop
