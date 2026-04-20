import React from 'react';
import bannerImg from '../images/banner.png'

function Banner() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12 md:py-20 flex flex-col lg:flex-row items-center gap-12">
      
      {/* Left Content (Text & Buttons) */}
      <div className="flex-1 w-full">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-50 border border-violet-100 text-violet-600 text-sm font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-violet-500"></span>
          New: AI-Powered Tools Available
        </div>
        
        {/* Heading */}
        <h1 className="text-5xl lg:text-6xl font-bold text-slate-800 leading-[1.15] mb-6">
          Supercharge Your<br/>Digital Workflow
        </h1>
        
        {/* Description */}
        <div className="text-gray-500 text-lg mb-8 max-w-lg leading-relaxed">
          <p>Access premium AI tools, design assets, templates, and productivity software—all in one place. Start creating faster today.</p>
          <p className="mt-2 text-gray-400">Explore Products</p>
        </div>
        
        {/* Buttons */}
        <div className="flex flex-wrap gap-4">
          <button className="btn btn-primary bg-violet-600 hover:bg-violet-700 border-none rounded-full px-8 text-white font-medium">
            Explore Products
          </button>
          
          <button className="btn btn-outline border-gray-300 text-gray-700 hover:bg-violet-50 hover:border-violet-300 hover:text-violet-700 rounded-full px-8 font-medium">
            {/* 🖼️ ICON MARKER: Watch Demo Play Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347c-.75.412-1.667-.13-1.667-.986V5.653z" />
            </svg>
            Watch Demo
          </button>
        </div>

      </div>

      <div className="flex-1 w-full flex justify-end">
        <img 
          src={bannerImg} 
          alt="Digital Workflow" 
          className="w-full max-w-[550px] rounded-2xl object-cover" 
        />
      </div>

    </div>
  );
}

export default Banner;