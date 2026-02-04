import React from 'react';
import { Check } from 'lucide-react';

const Packages: React.FC = () => {
  const packages = [
    {
      name: "Essencial",
      description: "Mão de obra especializada, custo-benefício para eventos menores.",
      features: [
        "Equipe de Copa/Cozinha",
        "Serviço Volante Básico",
        "Lista de compras inclusa",
        "Até 4 horas de evento"
      ],
      cta: "Quero o pacote Essencial",
      popular: false
    },
    {
      name: "Completo",
      description: "O mais contratado: equilíbrio entre preço e tranquilidade, tudo incluso.",
      features: [
        "Buffet Completo (Comida)",
        "Equipe completa",
        "Louças e Utensílios",
        "Bebidas não alcoólicas",
        "Até 5 horas de evento"
      ],
      cta: "Quero o pacote Completo",
      popular: true
    },
    {
      name: "Premium",
      description: "Para eventos maiores ou sob medida, adaptamos tudo ao seu sonho.",
      features: [
        "Cardápio Personalizado",
        "Equipe Extra",
        "Estações Gastronômicas",
        "Decoração da mesa do buffet",
        "Horas adicionais"
      ],
      cta: "Quero um orçamento Premium",
      popular: false
    },
  ];

  return (
    <section id="pacotes" className="py-20 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl md:text-4xl text-center font-bold text-emerald-900 mb-16">
          Nossos Pacotes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div 
              key={index} 
              className={`relative bg-white rounded-2xl p-8 border flex flex-col ${
                pkg.popular 
                  ? 'border-gold-400 shadow-2xl scale-105 z-10' 
                  : 'border-stone-200 shadow-lg hover:shadow-xl'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gold-500 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wide">
                  Mais Popular
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-stone-800 mb-2">{pkg.name}</h3>
              <p className="text-stone-500 text-sm mb-6 min-h-[40px]">{pkg.description}</p>
              
              <ul className="space-y-4 mb-8 flex-grow">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-stone-700">
                    <Check size={18} className="text-emerald-600 mr-2 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre o pacote ${pkg.name}.`}
                className={`w-full py-3 rounded-lg text-center font-bold transition-colors ${
                  pkg.popular
                    ? 'bg-emerald-800 text-white hover:bg-emerald-900'
                    : 'bg-stone-100 text-stone-800 hover:bg-stone-200'
                }`}
              >
                {pkg.popular ? 'Quero este pacote' : 'Consultar'}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;