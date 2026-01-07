import React, { useEffect, useState } from 'react';
import { Play, Flame, Timer, Activity, Dumbbell, ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffset(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-[110vh] flex items-center justify-center pt-20 overflow-hidden bg-black">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(163,230,53,0.15),_transparent_60%)] z-0 pointer-events-none"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 z-0"></div>

      {/* Marquee Background Text */}
      <div className="absolute top-1/4 left-0 w-full overflow-hidden opacity-10 z-0 select-none pointer-events-none" style={{ transform: `translateY(${offset * 0.2}px)` }}>
        <div className="whitespace-nowrap animate-marquee text-[15vw] font-black italic text-transparent stroke-white" style={{ WebkitTextStroke: '2px white' }}>
          TRAIN HARDER FASTER STRONGER TRAIN HARDER FASTER STRONGER
        </div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Left Content */}
        <div className="flex-1 text-center md:text-left pt-10 md:pt-0">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm">
             <span className="text-primary font-bold text-sm tracking-widest uppercase">★ The #1 Fitness App</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-6">
            SCULPT <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-lime-200">PERFECTION</span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-lg mx-auto md:mx-0 mb-10 leading-relaxed">
            Unleash your potential with data-driven workouts and world-class coaching. Your transformation begins now.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center md:justify-start">
            <button className="group relative px-8 py-4 bg-primary rounded-full font-bold text-black text-lg overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(163,230,53,0.6)]">
               <span className="relative z-10 flex items-center gap-2">Start Training <Play className="h-5 w-5 fill-black" /></span>
               <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
            <button className="flex items-center gap-3 text-white font-medium hover:text-primary transition-colors group">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all">
                <Play className="h-4 w-4 ml-1 fill-current" />
              </div>
              <span>Watch Video</span>
            </button>
          </div>
          
          <div className="mt-12 flex items-center justify-center md:justify-start gap-8 border-t border-white/10 pt-8">
            <div>
               <h3 className="text-3xl font-black text-white">15k+</h3>
               <p className="text-gray-500 text-xs uppercase tracking-wider">Members</p>
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <div>
               <h3 className="text-3xl font-black text-white">4.9</h3>
               <p className="text-gray-500 text-xs uppercase tracking-wider">Rating</p>
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <div>
               <h3 className="text-3xl font-black text-white">50+</h3>
               <p className="text-gray-500 text-xs uppercase tracking-wider">Expert Coaches</p>
            </div>
          </div>
        </div>

        {/* Right Image Composition */}
        <div className="flex-1 relative w-full max-w-[600px] h-[600px] md:h-[700px]">
           {/* Decorative circles */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 blur-[100px] rounded-full z-0"></div>
           
           {/* Main Image */}
           <div className="relative z-10 w-full h-full">
             <img 
               src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
               alt="Athlete" 
               className="w-full h-full object-cover rounded-[3rem] shadow-2xl mask-gradient-b grayscale hover:grayscale-0 transition-all duration-700"
               style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 90%, 90% 100%, 0 100%, 0 10%)' }}
             />
             
             {/* Floating Badge 1 */}
             <div className="absolute top-20 -left-6 bg-neutral-900/90 backdrop-blur-xl p-4 pr-8 rounded-2xl border border-white/10 shadow-2xl animate-float-slow">
               <div className="flex items-center gap-4">
                 <div className="p-3 bg-red-500/20 rounded-xl">
                   <Flame className="h-6 w-6 text-red-500" />
                 </div>
                 <div>
                   <p className="text-gray-400 text-xs font-bold uppercase">Calories</p>
                   <p className="text-white text-xl font-black">520 <span className="text-sm font-normal text-gray-400">kcal</span></p>
                 </div>
               </div>
             </div>

             {/* Floating Badge 2 */}
             <div className="absolute bottom-32 -right-6 bg-neutral-900/90 backdrop-blur-xl p-4 pr-8 rounded-2xl border border-white/10 shadow-2xl animate-float-delayed">
               <div className="flex items-center gap-4">
                 <div className="p-3 bg-primary/20 rounded-xl">
                   <Timer className="h-6 w-6 text-primary" />
                 </div>
                 <div>
                   <p className="text-gray-400 text-xs font-bold uppercase">Duration</p>
                   <p className="text-white text-xl font-black">45 <span className="text-sm font-normal text-gray-400">min</span></p>
                 </div>
               </div>
             </div>

             {/* Floating Badge 3 (Heart Rate) */}
             <div className="absolute top-1/2 -right-12 bg-neutral-900/90 backdrop-blur-xl p-3 rounded-2xl border border-white/10 shadow-2xl animate-pulse-slow hidden lg:block">
                <Activity className="h-8 w-8 text-primary" />
             </div>

           </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-gray-500" />
      </div>
    </section>
  );
};

export default Hero;