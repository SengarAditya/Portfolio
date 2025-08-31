import React, { useState } from 'react';
import { ExternalLink, Github, ChevronDown, ChevronUp } from 'lucide-react';

const Projects = () => {
  const [expandedProjects, setExpandedProjects] = useState<number[]>([]);

  const toggleProject = (index: number) => {
    setExpandedProjects(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const handleLinkClick = (url: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (url && url !== '#') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const projects = [
    {
      title: 'Resumind  – AI Powered Resume Analyzer',
      period: ' 08 - 2025',
      description: 'An AI-powered web app that compares resumes with job descriptions, generating ATS compatibility scores and actionable feedback',
      features: [
        'Instantly compares resumes with job descriptions, generating ATS compatibility scores and actionable feedback in under 3 seconds.',
        'Secure multi-format resume uploads (PDF, DOC, DOCX) with serverless login authentication and file storage via Puter.js.',
        'Responsive, modular UI built with React + TailwindCSS, ensuring seamless performance across devices.',
        'Intelligent AI prompt orchestration for precise ATS scoring and personalized improvement suggestions.',
        '200+ resumes reviewed.'
      ],
      tags: ['React','JavaScript', 'Tailwind CSS', 'Puter.js',  'Vercel'],
      links: {
        github: 'https://github.com/SengarAditya/ai-resume-analyzer',
        live: 'https://resumind-ai-resume-analyzer-six.vercel.app'
      }
    },
    {
      title: 'ScreenScape – Movie Search App',
      period: ' 02  - 2024',
      description: 'Modern library for all - time Movies',
      features: [
        'Responsive movie search platform powered by OMDb API, fetching real-time movie data. ',
        'Displays posters, summaries, ratings, and cast details with highly accurate async API calls',
        'Embedded YouTube trailers and video reviews for an enriched viewing experience.',
        'Robust error handling and fallback UI, minimizing failed search cases.',
        'Interactive movie cards and dynamic rendering to boost user engagement.s'
      ],
      tags: ['HTML', 'CSS', 'JavaSript'],
      links: {
        github: 'https://github.com/SengarAditya/ScreenScape',
        live: 'https://screen-scape-steel.vercel.app'
      }
    },
    {
      title: 'EasyGola',
      period: '05 2024 - 08 2024',
      description: 'E-commerce platform connecting local vendors with customers for easy online shopping.',
      features: [
        'Multi-vendor marketplace with vendor dashboard',
        'Real-time order tracking and notifications',
        'Integrated payment gateway with multiple options',
        'Advanced search and filtering capabilities',
        'Reached 20,000+ active users within first quarter'
      ],
      tags: ['Next.js', 'TypeScript', 'Stripe', 'MongoDB', 'Socket.io'],
      links: {
        github: '#',
        live: '#'
      }
    },
    {
      title: 'Quran Kareem',
      period: '07 2022 - 08 2023',
      description: 'Mobile application for reading and listening to the Holy Quran with multiple features.',
      features: [
        'Complete Quran with multiple translations',
        'Audio recitations from renowned Qaris',
        'Bookmark and note-taking functionality',
        'Prayer times with location-based calculations',
        'Offline reading capability'
      ],
      tags: ['React Native', 'SQLite', 'Audio API', 'Geolocation'],
      links: {
        github: '#',
        live: '#'
      }
    }
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 mb-8">
          <h2 className="text-2xl font-bold">Projects</h2>
          <span className="text-sm text-gray-400">(4)</span>
        </div>
        
        <div className="space-y-4">
          {projects.map((project, index) => {
            const isExpanded = expandedProjects.includes(index);
            
            return (
              <div key={index} className="border border-gray-800 rounded-lg overflow-hidden hover:border-gray-700 transition-colors">
                {/* Project Header - Always Visible */}
                <div 
                  className="p-6 cursor-pointer select-none"
                  onClick={() => toggleProject(index)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center">
                        <div className="w-4 h-4 bg-blue-400 rounded"></div>
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{project.title}</h3>
                        <p className="text-xs text-gray-400">{project.period}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        className={`p-1 transition-colors ${
                          project.links.github && project.links.github !== '#' 
                            ? 'text-gray-400 hover:text-white cursor-pointer' 
                            : 'text-gray-600 cursor-not-allowed'
                        }`}
                        onClick={(e) => handleLinkClick(project.links.github, e)}
                        disabled={!project.links.github || project.links.github === '#'}
                        title={project.links.github && project.links.github !== '#' ? "View on GitHub" : "GitHub link not available"}
                      >
                        <Github className="w-4 h-4" />
                      </button>
                      <button 
                        className={`p-1 transition-colors ${
                          project.links.live && project.links.live !== '#' 
                            ? 'text-gray-400 hover:text-white cursor-pointer' 
                            : 'text-gray-600 cursor-not-allowed'
                        }`}
                        onClick={(e) => handleLinkClick(project.links.live, e)}
                        disabled={!project.links.live || project.links.live === '#'}
                        title={project.links.live && project.links.live !== '#' ? "View live demo" : "Live demo not available"}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                      <div className="ml-2 text-gray-400">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Details - Collapsible */}
                <div className={`transition-all duration-300 ease-in-out ${
                  isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                } overflow-hidden`}>
                  <div className="px-6 pb-6 border-t border-gray-800">
                    <div className="pt-4 space-y-4">
                      {project.description && (
                        <p className="text-gray-300 text-sm">{project.description}</p>
                      )}

                      {project.features && (
                        <div>
                          <h4 className="text-sm font-medium mb-2 text-gray-200">Key Features:</h4>
                          <ul className="space-y-1 text-sm text-gray-300">
                            {project.features.map((feature, featureIndex) => (
                              <li key={featureIndex} className="flex items-start gap-2">
                                <span className="text-green-400 mt-1">●</span>
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div>
                        <h4 className="text-sm font-medium mb-2 text-gray-200">Technologies:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag, tagIndex) => (
                            <span
                              key={tagIndex}
                              className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded border border-gray-700"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;