import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Sun, Moon, Menu, X, Download } from 'lucide-react'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Experience', path: '/experience' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar({ darkMode, toggleDarkMode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className={`sticky top-0 z-50 backdrop-blur-md border-b ${darkMode ? 'bg-background-dark/80 border-white/10' : 'bg-background-light/80 border-black/10'}`}>
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo / Name */}
          <Link to="/" className="text-lg font-semibold tracking-tight">
            SD
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive(link.path)
                    ? darkMode ? 'text-white' : 'text-black'
                    : darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Side - Dark Mode Toggle & Resume */}
          <div className="hidden md:flex items-center gap-4">
            {/* Resume Button */}
            <a
              href="/SAI DISHA J_RVITM.pdf"
              download
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                darkMode
                  ? 'bg-white text-black hover:bg-gray-200'
                  : 'bg-black text-white hover:bg-gray-800'
              }`}
            >
              <Download size={16} />
              Resume
            </a>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                darkMode
                  ? 'bg-white/10 hover:bg-white/20 text-white'
                  : 'bg-black/5 hover:bg-black/10 text-black'
              }`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-inherit pt-4">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-medium py-2 transition-colors ${
                    isActive(link.path)
                      ? darkMode ? 'text-white' : 'text-black'
                      : darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="/resume.pdf"
                download
                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg w-fit ${
                  darkMode
                    ? 'bg-white text-black'
                    : 'bg-black text-white'
                }`}
              >
                <Download size={16} />
                Resume
              </a>
              <button
                onClick={toggleDarkMode}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg w-fit ${
                  darkMode
                    ? 'bg-white/10 text-white'
                    : 'bg-black/5 text-black'
                }`}
              >
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
                {darkMode ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
