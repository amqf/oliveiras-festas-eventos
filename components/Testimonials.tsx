import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Juliana S.",
      text: "Tudo perfeito, equipe atenciosa e comida deliciosa! Contratei para o aniversário de 1 ano do meu filho e foi só elogios.",
      image: "https://picsum.photos/id/64/100/100"
    },
    {
      name: "Carlos M.",
      text: "Meus convidados amaram o formato volante. A comida chegava quentinha e ninguém precisou ficar na fila. Recomendo muito!",
      image: "https://picsum.photos/id/91/100/100"
    },
    {
      name: "Fernanda L.",
      text: "Contratei apenas a mão de obra e foi a melhor escolha. Elas organizaram tudo na minha cozinha e deixaram tudo limpo no final.",
      image: "https://picsum.photos/id/129/100/100"
    }
  ];

  return (
    <section className="py-20 bg-emerald-900 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500 opacity-5 rounded-full translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gold-400 mb-4">
            Prova de Confiança
          </h2>
          <p className="text-emerald-100">Veja o que quem já contratou tem a dizer.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-emerald-800 p-8 rounded-2xl relative border border-emerald-700">
              <Quote className="absolute top-6 right-6 text-emerald-900 w-10 h-10 opacity-50" />
              
              <div className="flex items-center mb-6">
                <img 
                    src={review.image} 
                    alt={review.name} 
                    className="w-12 h-12 rounded-full border-2 border-gold-500 mr-4 object-cover"
                />
                <div>
                    <h4 className="font-bold text-white">{review.name}</h4>
                    <div className="flex text-gold-400">
                        <Star size={14} fill="currentColor" />
                        <Star size={14} fill="currentColor" />
                        <Star size={14} fill="currentColor" />
                        <Star size={14} fill="currentColor" />
                        <Star size={14} fill="currentColor" />
                    </div>
                </div>
              </div>
              
              <p className="text-emerald-100 italic leading-relaxed">
                "{review.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;