import React, { useState } from 'react';
import { EDUCATIONAL_FAQ } from '../constants';
import { Plus, Minus } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-luxury-card">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gold-500 text-sm font-bold tracking-widest uppercase mb-3">Tire suas dúvidas</h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-white">Você Pergunta, o Especialista Responde</h3>
        </div>

        <div className="space-y-4">
          {EDUCATIONAL_FAQ.map((item, index) => (
            <div 
              key={index} 
              className={`border border-white/5 rounded-sm transition-all duration-300 ${
                openIndex === index ? 'bg-white/5 border-gold-500/30' : 'bg-transparent hover:bg-white/5'
              }`}
            >
              <button
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className={`text-lg font-medium ${openIndex === index ? 'text-gold-400' : 'text-white'}`}>
                  {item.question}
                </span>
                {openIndex === index ? (
                  <Minus className="h-5 w-5 text-gold-500 flex-shrink-0" />
                ) : (
                  <Plus className="h-5 w-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6 text-gray-300 leading-relaxed border-t border-white/5 pt-4">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};