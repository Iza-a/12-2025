import React from 'react';
import { PERSONAS } from '../constants';
import { Button } from './Button';

export const PersonaSection: React.FC = () => {
  return (
    <section id="collections" className="py-24 bg-luxury-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gold-500 text-sm font-bold tracking-widest uppercase mb-3">Nossas Coleções</h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-white">Para cada momento, uma joia</h3>
          <div className="w-24 h-1 bg-gold-500 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PERSONAS.map((persona) => (
            <div 
              key={persona.id} 
              className="group relative bg-luxury-card rounded-sm overflow-hidden border border-white/5 hover:border-gold-500/30 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img 
                  src={persona.image} 
                  alt={persona.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 w-full p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <h4 className="text-2xl font-serif font-bold text-white mb-2">{persona.title}</h4>
                <p className="text-gray-300 mb-6 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 h-0 group-hover:h-auto">
                  {persona.description}
                </p>
                <div className="space-y-2 mb-6">
                  {persona.items.map(item => (
                    <div key={item} className="flex items-center text-gold-400 text-xs uppercase tracking-wide">
                      <span className="w-1 h-1 bg-gold-500 rounded-full mr-2"></span>
                      {item}
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full text-sm py-2">
                  Ver Modelos
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};