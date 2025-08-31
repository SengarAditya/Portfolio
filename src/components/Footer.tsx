import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t border-gray-800">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-sm text-gray-400 mb-4 ">
          Open to full-time opportunities and available to join immediately. I specialize
          in Full-Stack web development. Let's build something great together.
        </p>
        <div className="flex justify-center">
          <a 
  href="mailto:adityasengarjune30@gmail.com"
  className="inline-block px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-center no-underline"
>
  Get in touch
</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;