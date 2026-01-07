import React from 'react';

const Partners: React.FC = () => {
  const brands = ["NIKE", "PUMA", "REEBOK", "ADIDAS", "UNDER ARMOUR", "GYMSHARK"];
  
  return (
    <section className="bg-black py-10 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 overflow-hidden">
        <div className="flex justify-between items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 overflow-x-auto no-scrollbar">
          {brands.map((brand, idx) => (
            <span key={idx} className="text-2xl md:text-3xl font-black italic tracking-widest text-white whitespace-nowrap">
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;