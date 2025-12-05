import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-luxury-dark relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
            <div className="absolute top-10 left-10 w-32 h-32 border border-gold-500/10 rounded-full"></div>
            <div className="absolute bottom-10 right-10 w-64 h-64 border border-gold-500/10 rounded-full"></div>
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-gold-500 text-sm font-bold tracking-widest uppercase mb-3">Prova Social</h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-white">Quem usa, brilha</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-luxury-black p-8 border border-white/5 rounded-sm relative hover:border-gold-500/20 transition-colors">
              <Quote className="absolute top-4 right-4 h-8 w-8 text-gold-500/20" />
              
              <div className="flex items-center mb-6">
                <img 
                  src={t.image} 
                  alt={t.name}
                  className="w-12 h-12 rounded-full border-2 border-gold-500 object-cover mr-4"
                />
                <div>
                  <h4 className="text-white font-bold">{t.name}</h4>
                  <span className="text-xs text-gold-400 uppercase tracking-wide">{t.role}</span>
                </div>
              </div>
              
              <p className="text-gray-300 italic leading-relaxed">
                "{t.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};