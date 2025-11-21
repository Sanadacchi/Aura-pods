import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Star } from 'lucide-react';

interface ProductModel {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: string;
  rating: number;
  image: string;
}

const products: ProductModel[] = [
  {
    id: 'x1',
    name: 'Aura X1',
    tagline: 'The Flagship',
    description: 'Our signature over-ear headphones with industry-leading ANC and 40-hour battery life.',
    price: '$349',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'buds',
    name: 'Aura Buds',
    tagline: 'Pure Freedom',
    description: 'True wireless earbuds with spatial audio and IPX7 water resistance for your active lifestyle.',
    price: '$199',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'studio',
    name: 'Aura Studio',
    tagline: 'Reference Grade',
    description: 'Open-back monitor headphones designed for mixing, mastering, and critical listening.',
    price: '$599',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=1000'
  }
];

export const ProductLineup: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % products.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);

  const product = products[currentIndex];

  return (
    <section id="models" className="py-24 bg-aura-black relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-aura-accent/10 rounded-full filter blur-[128px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full filter blur-[128px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-aura-accent font-semibold tracking-wide uppercase">The Lineup</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            Find your perfect sound
          </p>
        </div>

        <div className="relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm">
          <div className="grid lg:grid-cols-2 gap-0">
            
            {/* Image Section */}
            <div className="relative h-96 lg:h-auto overflow-hidden group">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out transform group-hover:scale-110"
                style={{ backgroundImage: `url(${product.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-aura-black/80 to-transparent lg:bg-gradient-to-r" />
            </div>

            {/* Content Section */}
            <div className="p-8 lg:p-12 flex flex-col justify-center relative">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-600'}`} />
                  ))}
                </div>
                <span className="text-sm text-gray-400">{product.rating}/5.0</span>
              </div>

              <span className="text-aura-accent font-medium mb-2 block">{product.tagline}</span>
              <h3 className="text-4xl font-bold text-white mb-4">{product.name}</h3>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                {product.description}
              </p>

              <div className="flex items-center justify-between border-t border-white/10 pt-8 mt-auto">
                <div className="text-3xl font-bold text-white">{product.price}</div>
                <button className="flex items-center gap-2 bg-white text-aura-black px-6 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors">
                  Shop Now <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button 
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 text-white hover:bg-aura-accent transition-colors backdrop-blur-md border border-white/10 z-10"
            aria-label="Previous product"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 text-white hover:bg-aura-accent transition-colors backdrop-blur-md border border-white/10 z-10"
            aria-label="Next product"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
            {products.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? 'bg-aura-accent w-8' : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
