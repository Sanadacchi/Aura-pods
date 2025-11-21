import React from 'react';
import { Headphones, Instagram, Twitter, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-aura-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Headphones className="h-6 w-6 text-aura-accent" />
              <span className="text-white font-bold text-xl">AURA</span>
            </div>
            <p className="text-gray-400 text-sm">
              Engineering the future of personal audio. Experience silence. Experience sound.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-aura-accent transition-colors">Aura X1</a></li>
              <li><a href="#" className="hover:text-aura-accent transition-colors">Aura Buds</a></li>
              <li><a href="#" className="hover:text-aura-accent transition-colors">Accessories</a></li>
              <li><a href="#" className="hover:text-aura-accent transition-colors">Gift Cards</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-aura-accent transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-aura-accent transition-colors">Warranty</a></li>
              <li><a href="#" className="hover:text-aura-accent transition-colors">Order Status</a></li>
              <li><a href="#" className="hover:text-aura-accent transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe for the latest drops and offers.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/10 text-white px-4 py-2 rounded-l-md focus:outline-none w-full text-sm"
              />
              <button className="bg-aura-accent px-4 py-2 rounded-r-md text-white text-sm font-medium hover:bg-aura-accent-hover transition-colors">
                Join
              </button>
            </div>
            <div className="flex space-x-4 mt-6">
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5"/></a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5"/></a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-5 h-5"/></a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Aura Audio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};