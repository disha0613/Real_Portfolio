import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Mail } from 'lucide-react'

const titles = [
  "AI Engineer",
  "Machine Learning",
  "Automation"
]

export default function Home() {
  const [displayText, setDisplayText] = useState('')
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentTitle = titles[currentTitleIndex]
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentTitle.length) {
          setDisplayText(currentTitle.slice(0, displayText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1))
        } else {
          setIsDeleting(false)
          setCurrentTitleIndex((prev) => (prev + 1) % titles.length)
        }
      }
    }, isDeleting ? 50 : 100)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentTitleIndex])

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="max-w-3xl">
          {/* Name */}
          <h1 
            className="text-5xl md:text-7xl font-bold tracking-tight mb-4 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '100ms' }}
          >
            Sai Disha J
          </h1>
          
          {/* Title with Typing Animation */}
          <p 
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-6 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '200ms' }}
          >
            {displayText}
            <span className="animate-pulse">|</span>
          </p>
          
          {/* Positioning Line */}
          <p 
            className="text-lg md:text-xl text-gray-500 dark:text-gray-500 mb-10 max-w-2xl leading-relaxed opacity-0 animate-fade-in-up"
            style={{ animationDelay: '300ms' }}
          >
            I design and build applied AI systems that automate real-world decisions.
          </p>
          
          {/* CTA Buttons */}
          <div 
            className="flex flex-wrap gap-4 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '400ms' }}
          >
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-black dark:bg-white text-white dark:text-black font-medium rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors duration-200"
            >
              View Projects
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-black/20 dark:border-white/20 font-medium rounded-lg hover:border-black dark:hover:border-white transition-colors duration-200"
            >
              <Mail size={18} />
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
