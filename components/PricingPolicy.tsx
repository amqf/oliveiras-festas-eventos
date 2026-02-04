import React from 'react';

const PricingPolicy: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="font-serif text-2xl md:text-3xl text-center font-bold text-emerald-900 mb-8">
          Política de Cobrança por Idade
        </h2>
        <p className="text-center text-stone-600 mb-8">
            Transparência e regra clara para facilitar seu planejamento e lista de convidados.
        </p>

        <div className="overflow-hidden rounded-xl shadow-lg border border-stone-100">
          <table className="w-full text-left border-collapse">
            <thead className="bg-emerald-900 text-white">
              <tr>
                <th className="p-4 font-semibold text-center w-1/2 border-r border-emerald-800">Faixa Etária</th>
                <th className="p-4 font-semibold text-center w-1/2">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              <tr className="bg-stone-50">
                <td className="p-4 text-center text-stone-800 font-medium">0 a 5 anos</td>
                <td className="p-4 text-center text-green-600 font-bold uppercase">Isento</td>
              </tr>
              <tr className="bg-white">
                <td className="p-4 text-center text-stone-800 font-medium">6 a 10 anos</td>
                <td className="p-4 text-center text-stone-600">Meia (50%)</td>
              </tr>
              <tr className="bg-stone-50">
                <td className="p-4 text-center text-stone-800 font-medium">11 anos ou mais</td>
                <td className="p-4 text-center text-stone-600">Valor Integral</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default PricingPolicy;