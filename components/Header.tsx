
import React from 'react';

const LogoIcon = () => (
    <svg className="w-8 h-8 mr-3 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center">
            <LogoIcon />
            <h1 className="text-xl md:text-2xl font-bold text-white tracking-wider">
                Bulk Image <span className="text-cyan-400">Generator</span>
            </h1>
        </div>
      </div>
    </header>
  );
};
