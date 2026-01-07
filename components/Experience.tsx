import React from 'react';
import { Activity, Gauge } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section className="py-20 bg-neutral-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-white text-lg font-medium mb-2">Experience</h3>
          <h2 className="text-4xl md:text-6xl font-black text-white">FITNESS LIKE NEVER BEFORE</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1 */}
          <div className="relative h-[600px] rounded-[3rem] overflow-hidden group border border-white/5">
            <img 
              src="https://picsum.photos/id/1026/800/800" 
              alt="Endurance" 
              className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-10 left-10 z-10 max-w-xs">
              <h3 className="text-3xl font-bold text-white mb-4">Endurance Evolution</h3>
              <p className="text-gray-300 mb-6 text-sm">Boost Your Stamina And Resilience With Tailored Cardio And Endurance Workouts Designed To Keep You Moving Stronger For Longer.</p>
              <button className="bg-primary text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-lime-400">Read More</button>
            </div>
            {/* Overlay Graphic */}
            <div className="absolute bottom-10 right-10 z-10 bg-black/40 backdrop-blur-md p-6 rounded-3xl border border-white/10 flex flex-col items-center">
               <Activity className="h-8 w-8 text-primary mb-2" />
               <span className="text-4xl font-black text-white">95</span>
               <span className="text-xs text-gray-400 uppercase tracking-widest">BPM</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative h-[600px] rounded-[3rem] overflow-hidden group border border-white/5">
            <img 
              src="https://picsum.photos/id/1080/800/800" 
              alt="Speed" 
              className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-10 left-10 z-10 max-w-xs">
              <h3 className="text-3xl font-bold text-white mb-4">Speed Surge</h3>
              <p className="text-gray-300 mb-6 text-sm">Boost Your Agility And Explosiveness With High-Intensity Sprint And Movement Drills. Speed Surge Is Designed To Take Your Performance To The Next Level!</p>
              <button className="bg-primary text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-lime-400">Read More</button>
            </div>
            {/* Overlay Graphic */}
            <div className="absolute bottom-10 left-10 z-10 bg-black/40 backdrop-blur-md p-6 rounded-3xl border border-white/10 flex flex-col items-center">
               <Gauge className="h-8 w-8 text-primary mb-2" />
               <span className="text-4xl font-black text-white">1024</span>
               <span className="text-xs text-gray-400 uppercase tracking-widest">STEPS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;