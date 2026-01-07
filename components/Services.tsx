import React from 'react';
import { MoveRight, Zap, Target, HeartPulse, Dumbbell } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: "HIIT Intensity",
      desc: "Maximum burn in minimum time. Push your limits with our scientifically designed intervals.",
      icon: <Zap className="h-8 w-8 text-black" />,
      color: "bg-yellow-400"
    },
    {
      title: "Strength & Power",
      desc: "Build raw muscle and functional strength with olympic lifting and compound movements.",
      icon: <Dumbbell className="h-8 w-8 text-black" />,
      color: "bg-primary"
    },
    {
      title: "Precision Cardio",
      desc: "Engineered endurance training to optimize your heart health and stamina levels.",
      icon: <HeartPulse className="h-8 w-8 text-black" />,
      color: "bg-red-400"
    },
    {
      title: "Strategic Fat Loss",
      desc: "Data-driven metabolic conditioning to shed fat while preserving lean muscle mass.",
      icon: <Target className="h-8 w-8 text-black" />,
      color: "bg-blue-400"
    }
  ];

  return (
    <section id="service" className="py-32 bg-neutral-950 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
                <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">Our Expertise</span>
                <h2 className="text-5xl md:text-7xl font-black text-white leading-tight">
                    DISCOVER <br/>
                    <span className="text-outline">YOUR POWER</span>
                </h2>
            </div>
            <p className="text-gray-400 max-w-sm text-lg leading-relaxed mb-4">
                We don't just provide workouts; we engineer transformations. Choose your path to greatness.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="group relative bg-neutral-900/50 rounded-[2rem] p-8 border border-white/5 hover:border-white/20 transition-all duration-500 overflow-hidden hover:-translate-y-2">
              
              {/* Hover Gradient Background */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${service.color.replace('bg-', 'bg-')}`}></div>
              
              <div className="relative z-10 flex flex-col h-full justify-between min-h-[320px]">
                <div>
                    <div className={`${service.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 rotate-3 group-hover:rotate-12 transition-transform duration-500 shadow-lg`}>
                      {service.icon}
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:translate-x-1 transition-transform">{service.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                      {service.desc}
                    </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6 group-hover:border-white/30 transition-colors">
                    <span className="text-xs font-bold uppercase tracking-wider text-white">Explore</span>
                    <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all duration-300">
                        <MoveRight className="h-4 w-4" />
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;