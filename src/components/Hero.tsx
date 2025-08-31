import React from 'react';
import { Check, MapPin, Phone, Mail, Globe, Briefcase, User, Github, Linkedin, FileText, Twitter } from 'lucide-react';

const Hero = () => {
  return (
    <section className="pt-20 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Logo */}
        <div className="text-center mb-12">
          <div className="inline-block text-6xl font-bold tracking-wider mb-8">
            <span className="text-white">BR</span>
            <br />
            <span className="text-white">LA</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-12">
          {/* Left side - Profile Circle with Flag Overlay and Contact Info */}
          <div className="flex flex-col items-center lg:items-start">
            {/* Profile Circle and Name Section */}
            <div className="flex items-center gap-6 mb-8">
              {/* Profile Circle with overlaid Indian Flag */}
              <div className="relative w-40 h-40 lg:w-58 lg:h-58">
                {/* Profile Circle */}
                <div className="w-full h-full rounded-full border-2 border-gray-700 bg-gray-900 flex items-center justify-center">
                  <div className="text-gray-500 text-sm">Profile Image</div>
                </div>
                
                {/* Indian Flag SVG Overlay - positioned inside the circle */}
                <div className="absolute top-2 left-0 w-12 h-8 rounded-sm overflow-hidden border border-gray-700">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" className="w-full h-full">
                    {/* Top saffron band */}
                    <rect width="900" height="200" fill="#FF9933"/>
                    {/* Middle white band */}
                    <rect y="200" width="900" height="200" fill="white"/>
                    {/* Bottom green band */}
                    <rect y="400" width="900" height="200" fill="#138808"/>
                    
                    {/* Ashoka Chakra */}
                    <circle cx="450" cy="300" r="60" stroke="#000080" strokeWidth="4" fill="none"/>
                    <circle cx="450" cy="300" r="2.5" fill="#000080"/>
                    
                    {/* 24 spokes */}
                    <g transform="translate(450,300)" stroke="#000080" strokeWidth="2">
                      <line y1="-60" y2="60" transform="rotate(0)"/>
                      <line y1="-60" y2="60" transform="rotate(15)"/>
                      <line y1="-60" y2="60" transform="rotate(30)"/>
                      <line y1="-60" y2="60" transform="rotate(45)"/>
                      <line y1="-60" y2="60" transform="rotate(60)"/>
                      <line y1="-60" y2="60" transform="rotate(75)"/>
                      <line y1="-60" y2="60" transform="rotate(90)"/>
                      <line y1="-60" y2="60" transform="rotate(105)"/>
                      <line y1="-60" y2="60" transform="rotate(120)"/>
                      <line y1="-60" y2="60" transform="rotate(135)"/>
                      <line y1="-60" y2="60" transform="rotate(150)"/>
                      <line y1="-60" y2="60" transform="rotate(165)"/>
                      <line y1="-60" y2="60" transform="rotate(180)"/>
                      <line y1="-60" y2="60" transform="rotate(195)"/>
                      <line y1="-60" y2="60" transform="rotate(210)"/>
                      <line y1="-60" y2="60" transform="rotate(225)"/>
                      <line y1="-60" y2="60" transform="rotate(240)"/>
                      <line y1="-60" y2="60" transform="rotate(255)"/>
                      <line y1="-60" y2="60" transform="rotate(270)"/>
                      <line y1="-60" y2="60" transform="rotate(285)"/>
                      <line y1="-60" y2="60" transform="rotate(300)"/>
                      <line y1="-60" y2="60" transform="rotate(315)"/>
                      <line y1="-60" y2="60" transform="rotate(330)"/>
                      <line y1="-60" y2="60" transform="rotate(345)"/>
                    </g>
                  </svg>
                </div>
              </div>

              {/* Name and Title - positioned to the right of the profile image */}
              <div className="flex-1 mt-[100px] ml-[50px]">
                <h1 className="text-3xl lg:text-4xl font-bold mb-2 flex items-center gap-3">
                  Aditya Singh Sengar
                 
                </h1>
                <p className="text-blue-400 text-lg font-medium">Full Stack Engineer</p>
              </div>
            </div>

            {/* Contact Information - Now below the profile image */}
            <div className="space-y-4 text-gray-300">
              <div className="flex items-center gap-3">
                <Briefcase className="w-5 h-5 text-gray-400" />
                <span>Looking for full-time opportunities</span>
              </div>
              
              
              
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-gray-400" />
                <span>Lucknow, Uttar Pradesh, India</span>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <span>+919450464799</span>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <span>adityasengarjune30@gmail.com</span>
              </div>
              
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-gray-400" />
                <span>abdulbayees.me</span>
              </div>
              
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-400" />
                <span>he/him</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links - Changed to fixed 2x2 grid layout covering full width */}
        <div className="mt-12 grid grid-cols-2 gap-4">
          <a href="#" className="flex items-center gap-3 p-10  bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors border border-gray-800">
            <Github className="w-6 h-6" />
            <div className="text-left ml-[20px]">
              <div className="font-medium text-sm">GitHub</div>
              <div className="text-xs text-gray-400">sengaraditya</div>
            </div>
          </a>
          
          <a href="#" className="flex items-center gap-3 p-10  bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors border border-gray-800">
            <Linkedin className="w-6 h-6 text-blue-400" />
            <div className="text-left ml-[20px]">
              <div className="font-medium text-sm">LinkedIn</div>
              <div className="text-xs text-gray-400">Aditya Singh Sengar</div>
            </div>
          </a>
          
          <a href="#" className="flex items-center gap-3 p-10  bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors border border-gray-800">
            <Twitter className="w-6 h-6" />
            <div className="text-left ml-[20px]">
              <div className="font-medium text-sm">X</div>
              <div className="text-xs text-gray-400">@adityasengaar</div>
            </div>
          </a>
          
          <a href="#" className="flex items-center gap-3 p-10  bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors border border-gray-800">
            <FileText className="w-6 h-6 " />
            <div className="text-left ml-[20px]">
              <div className="font-medium text-sm">Resume</div>
              <div className="text-xs text-gray-400">Download my resume</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;