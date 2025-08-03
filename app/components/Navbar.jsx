'use client';
import React, { useState } from 'react';
import { Sword, Menu, X } from 'lucide-react';
// Navbar Component
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-black/90 backdrop-blur-md fixed w-full top-0 z-50 border-b border-red-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Sword className="h-8 w-8 text-red-500 mr-2" />
            <span className="text-xl font-bold text-white">Shadow Fight 2</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a href="#home" className="text-gray-300 hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Home</a>
              <a href="/blog/shadow-fight-3-vs-shadow-fight" className="text-gray-300 hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">sf3vssf2</a>
              <a href="/blog/Shadow-fight-2025" className="text-gray-300 hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Shadow-fight-2-offline</a>
              <a href="#download" className="text-gray-300 hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Download</a>
              <a href="#faq" className="text-gray-300 hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">FAQ</a>
            </div>
          </div>
          
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-md">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" className="text-gray-300 hover:text-red-400 block px-3 py-2 rounded-md text-base font-medium">Home</a>
            <a href="#features" className="text-gray-300 hover:text-red-400 block px-3 py-2 rounded-md text-base font-medium">Features</a>
            <a href="#gameplay" className="text-gray-300 hover:text-red-400 block px-3 py-2 rounded-md text-base font-medium">Gameplay</a>
            <a href="#download" className="text-gray-300 hover:text-red-400 block px-3 py-2 rounded-md text-base font-medium">Download</a>
            <a href="#faq" className="text-gray-300 hover:text-red-400 block px-3 py-2 rounded-md text-base font-medium">FAQ</a>
          </div>
        </div>
      )}
    </nav>
  );
};
export default Navbar;
// Exporting the Navbar component for use in other parts of the application 