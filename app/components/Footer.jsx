'use client';
import React from 'react';
import { Sword } from 'lucide-react';
// Footer Component
 const Footer = () => {
  return (
    <footer className="bg-black/95 text-white border-t border-red-900/20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center">
              <Sword className="h-6 w-6 text-red-500 mr-2" />
              <span className="text-lg font-bold">Shadow Fight 2</span>
            </div>
            <p className="text-gray-400 text-sm">
              Experience the ultimate martial arts combat game with unlimited resources and enhanced gameplay features.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#download" className="text-gray-400 hover:text-red-400 transition-colors">Download MOD APK</a></li>
              <li><a href="#features" className="text-gray-400 hover:text-red-400 transition-colors">Game Features</a></li>
              <li><a href="#gameplay" className="text-gray-400 hover:text-red-400 transition-colors">How to Play</a></li>
              <li><a href="#faq" className="text-gray-400 hover:text-red-400 transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Game Info</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400">Version: 2.28.0</li>
              <li className="text-gray-400">Size: 145 MB</li>
              <li className="text-gray-400">Developer: Nekki</li>
              <li className="text-gray-400">Category: Action</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#installation" className="text-gray-400 hover:text-red-400 transition-colors">Installation Guide</a></li>
              <li><a href="#compatibility" className="text-gray-400 hover:text-red-400 transition-colors">Compatibility</a></li>
              <li><a href="#troubleshooting" className="text-gray-400 hover:text-red-400 transition-colors">Troubleshooting</a></li>
              <li><a href="#updates" className="text-gray-400 hover:text-red-400 transition-colors">Updates</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-red-900/20 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Shadow Fight 2 MOD APK. This is an unofficial modification. All rights reserved to original developers.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Disclaimer: This MOD APK is for educational and entertainment purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;