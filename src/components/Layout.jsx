import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout({ children, darkMode, toggleDarkMode }) {
  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? 'bg-background-dark text-white' : 'bg-background-light text-black'}`}>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  )
}
