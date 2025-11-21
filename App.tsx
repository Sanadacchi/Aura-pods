import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { ProductShowcase } from './components/ProductShowcase';
import { ProductLineup } from './components/ProductLineup';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';
import Favicon from './components/Favicon';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-aura-black text-white font-sans selection:bg-aura-accent selection:text-white">
      <Favicon />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <ProductLineup />
        <div id="customize">
          <ProductShowcase />
        </div>
        <ContactForm />
      </main>
      <Footer />
      <ChatWidget />
    
    </div>
  );
};

export default App;
