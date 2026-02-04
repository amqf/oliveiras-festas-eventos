import React from 'react';
import { ChefHat, ShoppingBasket } from 'lucide-react';

const HowItWorks: React.FC = () => {
  return (
    <section id="como-funciona" className="py-20 bg-stone-100 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-emerald-900 mb-4">
            Como Funciona o Serviço
          </h2>
          <p className="text-stone-600 text-lg">Escolha a modalidade ideal para a sua necessidade.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow flex flex-col h-full border-t-4 border-gold-500">
            <div className="p-8 flex flex-col h-full">
              <div className="w-16 h-16 bg-gold-100 rounded-2xl flex items-center justify-center text-gold-600 mb-6">
                <ChefHat size={32} />
              </div>
              <h3 className="text-2xl font-bold text-stone-800 mb-4">1. Festa Completa</h3>
              <p className="text-stone-600 mb-6 flex-grow">
                Buffet fechado, alimentação completa (entrada + almoço ou jantar), equipe e materiais inclusos. 
                Nós levamos tudo e você só se preocupa em receber os elogios.
              </p>
              <div className="bg-emerald-50 text-emerald-800 px-4 py-3 rounded-lg font-medium text-sm text-center">
                ✨ Ideal para quem quer comodidade total
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow flex flex-col h-full border-t-4 border-emerald-600">
            <div className="p-8 flex flex-col h-full">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-700 mb-6">
                <ShoppingBasket size={32} />
              </div>
              <h3 className="text-2xl font-bold text-stone-800 mb-4">2. Apenas Mão de Obra</h3>
              <p className="text-stone-600 mb-6 flex-grow">
                Você escolhe o cardápio, recebe a nossa <strong>lista de compras personalizada</strong>, faz as compras e nossa equipe especializada cuida do preparo e serviço no dia.
              </p>
              <div className="bg-emerald-50 text-emerald-800 px-4 py-3 rounded-lg font-medium text-sm text-center">
                💰 Ideal para quem quer economizar
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;