import React, { useState } from 'react';
import { ProductVariant } from '../types';

const variants: ProductVariant[] = [
  { id: '1', name: 'Obsidian Black', colorCode: '#111827', image: 'Images/airpods1.jpeg' },
  { id: '2', name: 'Lunar Silver', colorCode: '#E5E7EB', image: 'Images/Airpods-silver.jpeg' },
  { id: '3', name: 'Nebula Blue', colorCode: '#3B82F6', image: 'Images/Airpods-blue.jpeg' },
];

export const ProductShowcase: React.FC = () => {
  const [activeVariant, setActiveVariant] = useState(variants[0]);

  return (
    <section className="py-24 bg-aura-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
          
          <div className="relative">
             <div className="aspect-w-1 aspect-h-1 rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-800 to-black p-8 border border-white/10">
               <img 
                 src={activeVariant.image} 
                 alt={activeVariant.name}
                 className="w-full h-full object-cover rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-500"
               />
             </div>
          </div>

          <div className="mt-10 lg:mt-0">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Choose your style.
            </h2>
            <p className="mt-4 text-lg text-gray-400">
              The Aura X1 comes in three stunning finishes designed to complement your personal aesthetic. Premium materials, matte finishes, and fingerprint-resistant coatings.
            </p>

            <div className="mt-8">
              <h3 className="text-sm font-medium text-gray-300">Color</h3>
              <div className="mt-4 flex items-center space-x-4">
                {variants.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => setActiveVariant(variant)}
                    className={`relative p-1 rounded-full flex items-center justify-center focus:outline-none ring-offset-2 ring-offset-black transition-all ${
                      activeVariant.id === variant.id ? 'ring-2 ring-white' : 'ring-0'
                    }`}
                  >
                    <span 
                      className="h-10 w-10 rounded-full border border-white/10"
                      style={{ backgroundColor: variant.colorCode }}
                    ></span>
                    <span className="sr-only">{variant.name}</span>
                  </button>
                ))}
              </div>
              <p className="mt-4 text-xl font-medium text-white">{activeVariant.name}</p>
            </div>
            
            <div className="mt-10 border-t border-white/10 pt-10">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-3xl font-bold text-white">$349.00</p>
                        <p className="text-sm text-gray-400">Free shipping & 30-day returns</p>
                    </div>
                    <button className="px-8 py-3 bg-white text-aura-black rounded-full font-bold hover:bg-gray-200 transition-colors">
                        Add to Cart
                    </button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};