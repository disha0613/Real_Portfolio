import ProjectCard from '../components/ProjectCard'

const projects = [
  {
    title: 'Conversational AI Bot for Banking Automation',
    description: 'An intelligent chatbot system designed to automate customer banking queries and transactions. Features natural language understanding, intent recognition, and seamless integration with banking APIs to handle account inquiries, transfers, and statement requests.',
    techStack: ['Python', 'NLP', 'LLM Integration', 'REST APIs', 'React.js'],
    githubLink: 'https://github.com/disha0613',
  },
  {
    title: 'HealthEd-AI – NLP Text Simplification',
    description: 'An AI-powered platform that transforms complex medical documents into patient-friendly language. Uses advanced NLP techniques to simplify medical terminology while maintaining accuracy, improving health literacy for diverse audiences.',
    techStack: ['Python', 'NLP', 'Machine Learning', 'Scikit-Learn', 'FastAPI'],
    githubLink: 'https://github.com/disha0613/HealthEd_AI',
  },
  {
    title: 'Digital Content Piracy Detection System',
    description: 'A machine learning system that identifies and detects pirated digital content across platforms. Implements content fingerprinting and similarity matching algorithms to protect intellectual property and combat digital piracy.',
    techStack: ['Python', 'Machine Learning', 'Data Pipelines', 'REST APIs', 'PostgreSQL'],
    githubLink: 'https://github.com/disha0613/NFT_marketPlace',
  },
]

export default function Projects() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      {/* Page Title */}
      <h1 
        className="text-4xl md:text-5xl font-bold mb-8 opacity-0 animate-fade-in-up"
        style={{ animationDelay: '100ms' }}
      >
        Projects
      </h1>

      {/* Description */}
      <p 
        className="text-lg text-gray-600 dark:text-gray-400 mb-12 max-w-2xl opacity-0 animate-fade-in-up"
        style={{ animationDelay: '200ms' }}
      >
        A selection of projects that demonstrate my expertise in building applied AI systems.
        Each project focuses on practical solutions with real-world impact.
      </p>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            techStack={project.techStack}
            githubLink={project.githubLink}
            demoLink={project.demoLink}
            delay={300 + index * 100}
          />
        ))}
      </div>
    </div>
  )
}
