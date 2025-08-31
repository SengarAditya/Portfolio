import React from 'react';

const Experience = () => {
  const experiences = [
    {
      title: 'AI Chef Master',
      company: '',
      period: '',
      location: '',
      status: 'active'
    },
    {
      title: 'Frontend Developer Intern',
      company: '',
      period: '01 2022 - 06 2024',
      location: '',
      status: 'completed',
      achievements: [
        'Increased user engagement by 40% and boosted site performance score from 73 to 90+ by migrating to Next.js 14 and optimizing images.',
        'Improved page load speed by 35% with Code splitting and CDN caching.',
        'Cut unnecessary re-renders by 40% using React and Redux best practices.',
        'Built 8+ features including Data Mesh (ION adoption), real-time notifications, and smart search.',
        'Delivered consistent, user-friendly UI/UX across web and mobile platforms.'
      ],
      tags: ['JavaScript', 'Next.js', 'React Native', 'React', 'TypeScript', 'Tailwind CSS', 'Redux', 'Figma', 'MongoDB', 'Problem Solving']
    }
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-8">Experience</h2>
        
        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <div key={index} className="border border-gray-800 rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${experience.status === 'active' ? 'bg-green-500' : 'bg-gray-500'}`}></div>
                  <div>
                    <h3 className="font-semibold">{experience.title}</h3>
                    {experience.period && (
                      <p className="text-xs text-gray-400">{experience.period}</p>
                    )}
                  </div>
                </div>
                <button className="p-1 text-gray-400 hover:text-white transition-colors">
                  <span className="text-lg">⋮</span>
                </button>
              </div>

              {experience.achievements && (
                <ul className="space-y-2 mb-4 text-sm text-gray-300">
                  {experience.achievements.map((achievement, achievementIndex) => (
                    <li key={achievementIndex} className="flex items-start gap-2">
                      <span className="text-blue-400 mt-1">●</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              )}

              {experience.tags && (
                <div className="flex flex-wrap gap-2">
                  {experience.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded border border-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;