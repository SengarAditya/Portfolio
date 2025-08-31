import React from 'react';

const Certifications = () => {
  const certifications = [
    {
      title: 'Full Stack Web Development Course',
      issuer: 'Apna College',
     
    },

    {
      title: '100+ DSA Problems Solved',
      issuer: 'LeetCode',
      
    },

    {
      title: 'ADOBE India Hackathon',
      issuer: 'Participation',
      
    },
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 mb-8">
          <h2 className="text-2xl font-bold">Achievements & Certifications</h2>
          <span className="text-sm text-gray-400">(1)</span>
        </div>
        
        <div className="space-y-6">
          {certifications.map((cert, index) => (
            <div key={index} className="border border-gray-800 rounded-lg p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center">
                    <div className="w-4 h-4 bg-green-400 rounded"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold">{cert.title}</h3>
                    <p className="text-sm text-gray-400">{cert.issuer} </p>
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

export default Certifications;