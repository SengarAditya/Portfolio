import React from 'react';

const Education = () => {
  const education = [
    
    {
      degree: 'Dr. A. P. J. Abdul Kalam Technical University, Lucknow',
      period: '11 / 2022 - 06 / 2026',
      status: 'completed'
    },
    {
      degree: '10+2  –  St. Thomas College, Lucknow',
      period: '04 / 2021 - 06 / 2022',
      status: 'completed'
    }
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-8">Education</h2>
        
        <div className="space-y-6">
          {education.map((edu, index) => (
            <div key={index} className="border border-gray-800 rounded-lg p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${edu.status === 'active' ? 'bg-green-500' : 'bg-gray-500'}`}></div>
                  <div>
                    <h3 className="font-semibold text-sm">{edu.degree}</h3>
                    <p className="text-xs text-gray-400">{edu.period}</p>
                  </div>
                </div>
                <button className="p-1 text-gray-400 hover:text-white transition-colors">
                  <span className="text-lg">⋮</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;