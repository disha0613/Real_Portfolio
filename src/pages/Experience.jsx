const experiences = [
  {
    role: 'Design Engineer Intern',
    company: 'Laversab',
    period: '2024',
    description: 'Designed and engineered AI-powered solutions for industrial automation. Developed machine learning models for predictive maintenance and real-time decision support systems.',
    highlights: [
      'Built ML pipelines for sensor data analysis',
      'Implemented automated quality control systems',
      'Collaborated with cross-functional engineering teams',
    ],
  },
  {
    role: 'Data Analyst Intern',
    company: 'Karo Startup',
    period: '2023',
    description: 'Analyzed large datasets to extract actionable insights and drive business decisions. Created automated reporting pipelines and visualization dashboards.',
    highlights: [
      'Developed automated data processing workflows',
      'Built interactive dashboards for stakeholder reporting',
      'Identified key trends impacting business metrics',
    ],
  },
  {
    role: 'Research Associate',
    company: 'JITSIE, IIT Madras',
    period: '2024',
    description: 'Conducted research in AI/ML with focus on applied machine learning solutions. Published findings and contributed to academic collaborations.',
    highlights: [
      'Research in advanced ML methodologies',
      'Collaborated with faculty on technical publications',
      'Presented research at academic forums',
    ],
  },
]

export default function Experience() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      {/* Page Title */}
      <h1 
        className="text-4xl md:text-5xl font-bold mb-16 opacity-0 animate-fade-in-up"
        style={{ animationDelay: '100ms' }}
      >
        Experience
      </h1>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-black/10 dark:bg-white/10 transform md:-translate-x-1/2" />

        {/* Experience Cards */}
        <div className="space-y-16">
          {experiences.map((exp, index) => (
            <div 
              key={exp.company}
              className={`relative flex flex-col md:flex-row gap-8 opacity-0 animate-fade-in-up ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
              style={{ animationDelay: `${200 + index * 100}ms` }}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-1/2 w-3 h-3 bg-black dark:bg-white rounded-full transform -translate-x-1/2 mt-2" />
              
              {/* Content */}
              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <div className="p-6 rounded-xl border border-black/10 dark:border-white/10 bg-surface-light dark:bg-surface-dark">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-xl font-semibold">{exp.role}</h3>
                    <span className="text-sm text-gray-500 dark:text-gray-500 whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {exp.company}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                    {exp.description}
                  </p>
                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, i) => (
                      <li 
                        key={i}
                        className="text-sm text-gray-500 dark:text-gray-500 flex items-start gap-2"
                      >
                        <span className="text-black dark:text-white mt-1">•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              {/* Empty space for opposite side */}
              <div className="hidden md:block md:w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
