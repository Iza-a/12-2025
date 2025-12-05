import React from 'react';
import { Button } from './Button';
import { ArrowRight } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/id/402/1920/1080" 
          alt="Joias de Luxo"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/70 to-luxury-black/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up space-y-8">
          <span className="inline-block py-1 px-3 border border-gold-500/50 rounded-full bg-black/30 backdrop-blur-sm text-gold-400 text-sm tracking-[0.2em] uppercase mb-4">
            Joalheria & Relojoaria
          </span>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Vitrine de Luxo com <br />
            <span className="text-gold-500 italic">Calor Humano</span>
          </h1>
          
          <p className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            Joias que eternizam momentos. Do atendimento personalizado na bancada à emoção da entrega. Sua história merece ouro 18k.
          </p>
          
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <Button className="min-w-[200px] gap-2">
                Fale com o Thiago <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
            <a href="#collections">
              <Button variant="outline" className="min-w-[200px]">
                Ver Coleções
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-[1px] h-16 bg-gradient-to-b from-gold-500 to-transparent"></div>
      </div>
    </section>
  );
};