import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react'

const contactLinks = [
  { 
    icon: Mail, 
    label: 'Email', 
    href: 'mailto:dishajayaram11@gmail.com', 
    description: 'dishajayaram11@gmail.com' 
  },
  { 
    icon: Linkedin, 
    label: 'LinkedIn', 
    href: 'https://www.linkedin.com/in/sai-disha-jayaram-5a7149263/', 
    description: 'sai-disha-jayaram-5a7149263' 
  },
  { 
    icon: Github, 
    label: 'GitHub', 
    href: 'https://github.com/disha0613', 
    description: 'disha0613' 
  },
]

export default function Contact() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      {/* Page Title */}
      <h1 
        className="text-4xl md:text-5xl font-bold mb-8 opacity-0 animate-fade-in-up"
        style={{ animationDelay: '100ms' }}
      >
        Contact
      </h1>

      {/* Collaboration Message */}
      <div 
        className="max-w-2xl mb-16 opacity-0 animate-fade-in-up"
        style={{ animationDelay: '200ms' }}
      >
        <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
          I'm always open to discussing new projects, creative ideas, or opportunities to be 
          part of your vision. Whether you have a question or just want to connect, feel free 
          to reach out.
        </p>
        <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
          Currently based in Bengaluru and available for remote work or relocation. Let's build 
          something that matters.
        </p>
      </div>

      {/* Contact Links */}
      <div 
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 opacity-0 animate-fade-in-up"
        style={{ animationDelay: '300ms' }}
      >
        {contactLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-xl border border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 transition-all duration-300 bg-surface-light dark:bg-surface-dark"
          >
            <div className="flex items-center gap-3 mb-3">
              <link.icon size={24} className="text-gray-500 group-hover:text-black dark:group-hover:text-white transition-colors" />
              <span className="font-semibold">{link.label}</span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              {link.description}
            </p>
            <div className="flex items-center gap-1 mt-3 text-sm text-gray-500 group-hover:text-black dark:group-hover:text-white transition-colors">
              <span>Reach out</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </a>
        ))}
      </div>

      {/* Final CTA */}
      <div 
        className="opacity-0 animate-fade-in-up"
        style={{ animationDelay: '400ms' }}
      >
        <p className="text-gray-500 dark:text-gray-500">
          Prefer email? Write to me at{' '}
          <a 
            href="mailto:dishajayaram11@gmail.com" 
            className="text-black dark:text-white underline underline-offset-4 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
dishajayaram11@gmail.com          </a>
        </p>
      </div>
    </div>
  )
}
