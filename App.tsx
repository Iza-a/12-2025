import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PersonaSection } from './components/PersonaSection';
import { About } from './components/About';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-luxury-black text-gray-200 font-sans selection:bg-gold-500 selection:text-black">
      <Navbar />
      
      <main>
        <Hero />
        <PersonaSection />
        <About />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;