import React, { useState } from 'react';
import { ChevronDown, ChevronUp, PlusCircle, User, Coffee, Flame } from 'lucide-react';

const Inclusions: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* O Que está incluso */}
          <div>
            <h2 className="font-serif text-3xl font-bold text-emerald-900 mb-6">
              O que está incluso?
            </h2>
            <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-emerald-600 mb-6">
              <h3 className="font-bold text-xl mb-2 text-stone-800">Benefício Principal</h3>
              <p className="text-stone-600">
                Organização, conforto e estrutura completa para seu evento. Você aproveita a festa, nós cuidamos dos detalhes.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-5 bg-white hover:bg-stone-50 transition-colors"
              >
                <span className="font-bold text-stone-800">Ver detalhes técnicos do que levamos</span>
                {isOpen ? <ChevronUp className="text-stone-400"/> : <ChevronDown className="text-stone-400"/>}
              </button>
              
              {isOpen && (
                <div className="p-5 border-t border-stone-100 bg-stone-50 text-stone-700 text-sm space-y-2">
                  <p>• Equipe uniformizada</p>
                  <p>• Bandejas e utensílios de servir</p>
                  <p>• Material de limpeza para a cozinha</p>
                  <p>• Montagem e desmontagem da estrutura de buffet</p>
                  <p>• Copos e taças (no pacote completo)</p>
                  <p>• Guardanapos de alta qualidade</p>
                </div>
              )}
            </div>
          </div>

          {/* Profissionais Adicionais */}
          <div>
            <h2 className="font-serif text-3xl font-bold text-emerald-900 mb-6">
              Profissionais Adicionais
            </h2>
            <p className="text-stone-600 mb-8">
                Podem ser contratados à parte ou incluídos no seu orçamento personalizado.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center bg-white p-4 rounded-lg shadow-sm">
                <div className="bg-gold-100 p-3 rounded-full mr-4 text-gold-600">
                    <User size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-stone-800">Garçom Extra</h4>
                    <p className="text-xs text-stone-500">Para maior agilidade no serviço de bebidas</p>
                </div>
              </div>

              <div className="flex items-center bg-white p-4 rounded-lg shadow-sm">
                <div className="bg-gold-100 p-3 rounded-full mr-4 text-gold-600">
                    <Flame size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-stone-800">Churrasqueiro</h4>
                    <p className="text-xs text-stone-500">Especialista para cuidar da grelha</p>
                </div>
              </div>

              <div className="flex items-center bg-white p-4 rounded-lg shadow-sm">
                <div className="bg-gold-100 p-3 rounded-full mr-4 text-gold-600">
                    <Coffee size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-stone-800">Copeira</h4>
                    <p className="text-xs text-stone-500">Organização e limpeza constante das louças</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Inclusions;