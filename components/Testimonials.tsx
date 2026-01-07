import React from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-neutral-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4">YOUR SUCCESS<br /><span className="text-primary">STORIES</span>, OUR INSPIRATION</h2>
          <p className="text-gray-400">See How Our Customers Have Achieved Their Goals.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
            {/* Large Feature Image */}
            <div className="w-full lg:w-1/3">
                <img src="https://picsum.photos/id/1011/500/700" alt="Success Story" className="rounded-3xl w-full h-[500px] object-cover grayscale brightness-75 mask-gradient" />
            </div>

            {/* Quote Area */}
            <div className="w-full lg:w-2/3 bg-neutral-900/50 p-8 md:p-12 rounded-3xl border border-white/5 relative">
                <div className="absolute -top-6 -left-6 text-primary opacity-20 text-9xl font-serif">"</div>
                <blockquote className="relative z-10">
                    <p className="text-xl md:text-2xl text-gray-200 font-medium italic leading-relaxed mb-8">
                        "I Love The Variety Of Workouts On X1 Fitness. Whether It's HIIT, Yoga, Or Strength Training, There's Always Something New To Try. The Progress Tracking Tools Keep Me Motivated!"
                    </p>
                    <div className="flex justify-between items-end">
                        <div>
                            <h4 className="text-white font-bold text-xl">— James T.</h4>
                            <p className="text-gray-500 text-sm">LA, USA</p>
                        </div>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-4 w-4 fill-primary text-primary" />)}
                        </div>
                    </div>
                </blockquote>
            </div>
        </div>
        
        {/* Thumbnails / Controls */}
        <div className="mt-12 flex justify-end gap-4 items-center">
            <button className="p-3 rounded-full border border-white/20 text-white hover:bg-primary hover:text-black transition-colors">
                <ChevronLeft className="h-6 w-6" />
            </button>
            <div className="flex gap-4">
                 {[1, 2].map(i => (
                     <div key={i} className="w-16 h-24 rounded-xl overflow-hidden opacity-50 hover:opacity-100 cursor-pointer transition-opacity">
                         <img src={`https://picsum.photos/id/${330+i}/200/300`} className="w-full h-full object-cover grayscale" alt="Thumb" />
                     </div>
                 ))}
            </div>
            <button className="p-3 rounded-full border border-white/20 text-white hover:bg-primary hover:text-black transition-colors">
                <ChevronRight className="h-6 w-6" />
            </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;