import React, { useState } from 'react';
import { Menu, X, UtensilsCrossed } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Tipos de Evento', href: '#eventos' },
    { name: 'Como Funciona', href: '#como-funciona' },
    { name: 'Pacotes', href: '#pacotes' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
            <div className="w-10 h-10 bg-emerald-900 rounded-full flex items-center justify-center text-gold-400">
              <UtensilsCrossed size={20} />
            </div>
            <div>
                <h1 className="font-serif text-xl font-bold text-emerald-900 leading-tight">Oliveiras</h1>
                <span className="text-xs uppercase tracking-widest text-gold-600 font-bold block">Festas & Eventos</span>
            </div>
          </div>
          
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-stone-600 hover:text-emerald-800 font-medium transition-colors text-sm uppercase tracking-wide"
              >
                {link.name}
              </a>
            ))}
            <a 
                href="https://wa.me/5514991648057"
                className="bg-emerald-800 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-emerald-900 transition-colors shadow-lg"
            >
                Orçamento
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-stone-600 hover:text-emerald-800 p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-stone-100 absolute w-full shadow-xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 text-base font-medium text-stone-600 hover:text-emerald-800 hover:bg-stone-50 rounded-md"
              >
                {link.name}
              </a>
            ))}
             <a 
                href="https://wa.me/5514991648057"
                className="block text-center mt-4 bg-emerald-800 text-white px-3 py-3 rounded-md text-base font-bold hover:bg-emerald-900"
            >
                Pedir Orçamento
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;