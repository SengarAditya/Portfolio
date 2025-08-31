import React from 'react';
import { Search, Github, ExternalLink } from 'lucide-react';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-sm border-b border-gray-800 ">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-end items-center">
        
        <div className="flex items-center space-x-4">
           <a href="https://github.com" target="_blank" rel="noopener noreferrer"/>
          <Github className="w-4 h-4 text-gray-400 hover:text-white transition-colors cursor-pointer" />
          <ExternalLink className="w-4 h-4 text-gray-400 hover:text-white transition-colors cursor-pointer" />
        </div>
      </div>
    </header>
  );
};

export default Header;