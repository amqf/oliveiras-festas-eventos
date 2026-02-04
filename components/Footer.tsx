import React from 'react';
import { Instagram, Facebook, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contato" className="bg-stone-900 text-stone-400 pt-20 pb-10 border-t border-stone-800 scroll-mt-64">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Final CTA Section */}
        <div className="bg-emerald-800 rounded-3xl p-8 md:p-12 text-center -mt-32 shadow-2xl relative z-10 mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-8">
            Pronto para um evento inesquecível?
          </h2>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a 
              href="https://wa.me/5511999999999?text=Olá, quero um orçamento para buffet completo."
              className="bg-gold-500 text-emerald-900 px-6 py-4 rounded-xl font-bold hover:bg-gold-400 transition-colors shadow-lg"
            >
              Quero buffet volante completo
            </a>
            <a 
              href="https://wa.me/5511999999999?text=Olá, quero contratar apenas a equipe."
              className="bg-white text-emerald-900 px-6 py-4 rounded-xl font-bold hover:bg-stone-100 transition-colors shadow-lg"
            >
              Quero apenas a equipe
            </a>
            <a 
              href="https://wa.me/5511999999999?text=Olá, preciso de ajuda para escolher o melhor pacote."
              className="border-2 border-white text-white px-6 py-4 rounded-xl font-bold hover:bg-emerald-900 transition-colors"
            >
              Preciso de ajuda para escolher
            </a>
          </div>
        </div>

        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div>
            <h3 className="font-serif text-2xl font-bold text-white mb-4">Fernanda Oliveira</h3>
            <p className="mb-4 text-sm leading-relaxed">
              Transformando celebrações em momentos deliciosos e inesquecíveis. 
              Serviço de buffet volante com excelência e sofisticação.
            </p>
            <div className="flex justify-center md:justify-start space-x-4">
              <a href="#" className="hover:text-gold-500 transition-colors"><Instagram size={24} /></a>
              <a href="#" className="hover:text-gold-500 transition-colors"><Facebook size={24} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6 text-sm">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center justify-center md:justify-start gap-2">
                <span className="bg-stone-800 p-2 rounded-full"><Mail size={16} /></span>
                <span>contato@fernandaoliveirabuffet.com.br</span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2">
                 <span className="bg-stone-800 p-2 rounded-full"><MapPin size={16} /></span>
                 <span>São Paulo - SP e Região</span>
              </li>
            </ul>
          </div>

          <div>
             <h4 className="text-white font-bold uppercase tracking-widest mb-6 text-sm">Links Rápidos</h4>
             <ul className="space-y-2 text-sm">
                <li><a href="#eventos" className="hover:text-white transition-colors">Tipos de Evento</a></li>
                <li><a href="#pacotes" className="hover:text-white transition-colors">Pacotes</a></li>
                <li><a href="#como-funciona" className="hover:text-white transition-colors">Como funciona</a></li>
             </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-12 pt-8 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Fernanda Oliveira Buffet. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;