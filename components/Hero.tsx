import React from 'react';
import { MessageCircle } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center bg-stone-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1920&auto=format&fit=crop"
          alt="Evento elegante com buffet"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-md">
          Buffet Volante para <br/>
          <span className="text-gold-400 italic">Eventos Inesquecíveis</span>
        </h1>
        
        <p className="text-lg md:text-xl text-stone-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Sofisticação, praticidade e sabor para aniversários, casamentos, festas infantis e eventos em geral.
          Equipe circulando e servindo seus convidados com elegância e conforto.
        </p>

        <a
          href="https://wa.me/5511999999999?text=Olá! Gostaria de planejar meu evento com a Fernanda Oliveira Buffet."
          className="inline-flex items-center gap-3 bg-green-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-green-700 transition-all transform hover:-translate-y-1 shadow-xl hover:shadow-2xl border-2 border-transparent hover:border-green-400"
        >
          <MessageCircle size={24} />
          Planeje seu evento pelo WhatsApp
        </a>
      </div>
    </section>
  );
};

export default Hero;