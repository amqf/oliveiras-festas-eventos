import React from 'react';
import { Cake, PartyPopper, Heart, Beer, Briefcase } from 'lucide-react';

const EventTypes: React.FC = () => {
  const events = [
    { name: 'Aniversários', icon: <Cake size={40} /> },
    { name: 'Festas Infantis', icon: <PartyPopper size={40} /> },
    { name: 'Casamentos', icon: <Heart size={40} /> },
    { name: 'Festa de Boteco', icon: <Beer size={40} /> },
    { name: 'Corporativo', icon: <Briefcase size={40} /> },
  ];

  return (
    <section id="eventos" className="py-16 bg-emerald-900 text-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl text-center font-bold mb-12 text-gold-400">
          Tipos de Evento que Atendemos
        </h2>
        
        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          {events.map((event, index) => (
            <div key={index} className="flex flex-col items-center group w-36">
              <div className="w-20 h-20 rounded-full bg-emerald-800 flex items-center justify-center mb-4 group-hover:bg-gold-500 group-hover:text-emerald-900 transition-colors border border-emerald-700">
                {event.icon}
              </div>
              <span className="text-center font-medium text-emerald-100 group-hover:text-white transition-colors">
                {event.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventTypes;