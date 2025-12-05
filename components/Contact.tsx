import React from 'react';
import { MapPin, Phone, Instagram, Clock } from 'lucide-react';
import { ADDRESS, LOCATION, WHATSAPP_NUMBER, WHATSAPP_LINK } from '../constants';
import { Button } from './Button';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="relative py-24 bg-luxury-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div className="space-y-8">
            <div>
              <h2 className="text-gold-500 text-sm font-bold tracking-widest uppercase mb-3">Venha nos visitar</h2>
              <h3 className="text-4xl font-serif font-bold text-white mb-6">Art's Jóias</h3>
              <p className="text-gray-300 text-lg">
                Quer descobrir o tamanho do anel ou polir sua peça? Estamos esperando você para um café.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-gold-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-bold mb-1">Endereço</h4>
                  <p className="text-gray-400">{ADDRESS}</p>
                  <p className="text-gray-400">{LOCATION}, Brasil</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-gold-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-bold mb-1">Horário de Atendimento</h4>
                  <p className="text-gray-400">Segunda a Sexta: 09h às 18h</p>
                  <p className="text-gray-400">Sábado: 09h às 13h</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-gold-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-bold mb-1">Contato</h4>
                  <p className="text-gray-400">WhatsApp: {WHATSAPP_NUMBER}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-6">
               <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <Button>Chamar no WhatsApp</Button>
               </a>
            </div>
          </div>

          <div className="h-[400px] lg:h-auto bg-luxury-card rounded-sm overflow-hidden border border-white/10 relative group">
             {/* Simulating Map with an Image for design purposes, in production use Google Maps Embed */}
             <img 
                src="https://picsum.photos/id/1031/800/600" 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500" 
                alt="Map location"
             />
             <div className="absolute inset-0 flex items-center justify-center">
                 <Button variant="ghost" className="bg-black/50 backdrop-blur-md border border-white/20">
                    <MapPin className="mr-2 h-4 w-4"/> Ver no Google Maps
                 </Button>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};