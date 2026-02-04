import React from 'react';
import { Users, Armchair, Utensils, Sparkles } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <Users size={32} className="text-gold-600" />,
      title: "Mobilidade",
      description: "A comida vai até o convidado, evitando filas e aglomerações em um único ponto."
    },
    {
      icon: <Armchair size={32} className="text-gold-600" />,
      title: "Conforto",
      description: "Os convidados circulam, conversam e aproveitam o evento livremente enquanto são servidos."
    },
    {
      icon: <Utensils size={32} className="text-gold-600" />,
      title: "Variedade",
      description: "Opções frias e quentes servidas de forma contínua durante todo o período da festa."
    },
    {
      icon: <Sparkles size={32} className="text-gold-600" />,
      title: "Versatilidade",
      description: "Ideal para eventos informais, modernos ou sofisticados. Adapta-se ao seu estilo."
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-emerald-900 mb-6">
            O que é Buffet Volante?
          </h2>
          <p className="text-stone-600 text-lg leading-relaxed">
            Nossa equipe circula pelo evento servindo porções práticas (finger foods, copinhos, pequenas delícias) diretamente aos convidados.
            <span className="block mt-2 font-semibold text-emerald-800">Sem filas, sem necessidade de mesas fixas.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-stone-50 p-8 rounded-xl hover:shadow-lg transition-shadow border border-stone-100 text-center group">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-stone-800 mb-3">{feature.title}</h3>
              <p className="text-stone-600">{feature.description}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
            <p className="text-stone-500 italic text-lg">
                "O formato perfeito para quem busca praticidade sem abrir mão da sofisticação."
            </p>
        </div>
      </div>
    </section>
  );
};

export default Features;