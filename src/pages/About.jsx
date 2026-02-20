import { MapPin } from 'lucide-react'

const skills = {
  'Programming': ['Python', 'Java', 'JavaScript', 'SQL'],
  'AI/ML': ['Machine Learning', 'NLP', 'Scikit-Learn', 'LLM Integration'],
  'Automation': ['n8n', 'REST APIs', 'Workflow Automation', 'Data Pipelines'],
  'Web': ['React.js', 'Git'],
}

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      {/* Page Title */}
      <h1 
        className="text-4xl md:text-5xl font-bold mb-8 opacity-0 animate-fade-in-up"
        style={{ animationDelay: '100ms' }}
      >
        About
      </h1>

      {/* Professional Narrative */}
      <div 
        className="max-w-3xl mb-16 opacity-0 animate-fade-in-up"
        style={{ animationDelay: '200ms' }}
      >
        <div className="flex items-start gap-2 mb-6">
          <MapPin size={20} className="text-gray-500 mt-1 flex-shrink-0" />
          <p className="text-gray-500">Bengaluru, India</p>
        </div>

        <div className="space-y-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
          <p>
            I build applied AI systems that solve real-world problems. My focus is on creating 
            production-ready tools that automate decisions and streamline workflows—bridging the 
            gap between cutting-edge research and practical implementation.
          </p>
          <p>
            With deep expertise in NLP and large language models, I design systems that understand, 
            process, and generate human language at scale. From conversational interfaces to 
            document automation, I architect solutions that reduce manual effort and increase efficiency.
          </p>
          <p>
            My approach combines system-level thinking with hands-on implementation. I don't just 
            train models—I build pipelines, integrate APIs, and deploy solutions that work in 
            production environments. Every project I take on is driven by measurable impact and 
            practical utility.
          </p>
          <p>
            Previously, I've worked across research labs, startups, and engineering teams—each 
            experience sharpening my ability to translate complex requirements into elegant, 
            scalable systems.
          </p>
        </div>
      </div>

      {/* Skills Section */}
      <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
        <h2 className="text-2xl font-semibold mb-8">Skills</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(skills).map(([category, skillList], categoryIndex) => (
            <div 
              key={category}
              className="p-6 rounded-xl border border-black/10 dark:border-white/10"
              style={{ animationDelay: `${400 + categoryIndex * 100}ms` }}
            >
              <h3 className="text-lg font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {skillList.map((skill) => (
                  <li 
                    key={skill}
                    className="text-gray-600 dark:text-gray-400"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
