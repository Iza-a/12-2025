import React from 'react';
import { Hammer, Star, Heart } from 'lucide-react';
import { OWNER_NAME } from '../constants';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square rounded-sm overflow-hidden border border-white/10 relative z-10">
              <img 
                src="https://picsum.photos/id/1012/800/800" 
                alt="Thiago trabalhando na bancada"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Outline box effect */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-gold-500/30 z-0 hidden lg:block"></div>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-gold-500 text-sm font-bold tracking-widest uppercase mb-3">Nossa Essência</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
                Mais que vendedores,<br /> somos especialistas.
              </h3>
            </div>

            <p className="text-gray-300 text-lg font-light leading-relaxed">
              Na Art's Jóias, você não fala com um sistema, você fala com o {OWNER_NAME}. 
              Nossa bancada é o coração da loja, onde ajustamos, polimos e criamos peças que contam histórias.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center">
                    <Hammer className="h-6 w-6 text-gold-500" />
                  </div>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Bancada Própria</h4>
                  <p className="text-sm text-gray-400">Ajustes e polimentos feitos por quem entende.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center">
                    <Heart className="h-6 w-6 text-gold-500" />
                  </div>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Calor Humano</h4>
                  <p className="text-sm text-gray-400">Atendimento que entende a emoção do seu momento.</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10">
              <p className="text-gold-300 italic font-serif text-xl">
                "Não vendemos apenas metal. Entregamos a emoção de abrir a caixinha de veludo vermelho."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};