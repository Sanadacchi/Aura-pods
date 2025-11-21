import React from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-aura-black pt-20 pb-16 md:pt-32 md:pb-24 lg:pt-40 lg:pb-32">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center">
        
        {/* Text Content */}
        <div className="w-full lg:w-1/2 text-center lg:text-left z-10">
          <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="block">Sound</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-aura-accent to-purple-400">
              Redefined
            </span>
          </h1>
          <p className="mt-3 max-w-md mx-auto lg:mx-0 text-base text-gray-400 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Immerse yourself in pure audio bliss with the Aura X1. Industry-leading noise cancellation meets studio-quality sound engineering.
          </p>
          <div className="mt-10 sm:flex sm:justify-center lg:justify-start gap-4">
            <div className="rounded-full shadow">
              <a href="#" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-aura-accent hover:bg-aura-accent-hover md:py-4 md:text-lg md:px-10 transition-all transform hover:scale-105">
                Get Aura X1
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
            <div className="mt-3 sm:mt-0">
              <a href="#" className="w-full flex items-center justify-center px-8 py-3 border border-white/20 text-base font-medium rounded-full text-white bg-white/5 hover:bg-white/10 backdrop-blur-sm md:py-4 md:text-lg md:px-10 transition-all">
                <PlayCircle className="mr-2 h-5 w-5 text-gray-300" />
                Watch Film
              </a>
            </div>
          </div>
        </div>

        {/* Image Content */}
        <div className="w-full lg:w-1/2 mt-12 lg:mt-0 relative">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
             {/* Abstract background blobs */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
            
            <img
              className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
              src="Images/headphones1.jpeg"
              alt="Aura X1 Headphones"
            />
            
            {/* Floating Specs Card */}
            <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10 flex justify-between text-center">
                <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Battery</p>
                    <p className="text-white font-bold">40 Hours</p>
                </div>
                <div className="w-px bg-white/20"></div>
                <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Driver</p>
                    <p className="text-white font-bold">40mm Bio</p>
                </div>
                <div className="w-px bg-white/20"></div>
                <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Weight</p>
                    <p className="text-white font-bold">250g</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};