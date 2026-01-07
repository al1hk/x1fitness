import React from 'react';

const Trainers: React.FC = () => {
  const trainers = [
    { name: "Blake Hunter", role: "Strength Coach", img: "https://picsum.photos/id/91/400/500" },
    { name: "Liam Crossfit", role: "HIIT Specialist", img: "https://picsum.photos/id/802/400/500" },
    { name: "Logan Torque", role: "Endurance Expert", img: "https://picsum.photos/id/177/400/500" },
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h3 className="text-white text-lg font-medium mb-2">Your Fitness</h3>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4">GOALS, THEIR EXPERTISE</h2>
          <p className="text-gray-400">Our Team Of Certified Trainers Brings Unparalleled Expertise.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <div key={index} className="flex flex-col items-center group">
              <div className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden mb-6 border border-white/10">
                <img 
                  src={trainer.img} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
              </div>
              <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{trainer.name}</h3>
              <p className="text-gray-500 text-sm uppercase tracking-widest">{trainer.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;