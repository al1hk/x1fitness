import React from 'react';
import { Apple, Users, TrendingUp, Crown } from 'lucide-react';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-white text-lg font-medium tracking-wide mb-2">Inspired to</h3>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">INSPIRE YOUR BEST SELF</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We're Your Partner In Achieving A Healthier, Stronger, And More Confident You.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center">
          {/* Left Column Features */}
          <div className="space-y-6">
            <FeatureCard 
              icon={<Apple className="h-6 w-6 text-primary" />} 
              title="Nutrition Guidance" 
              desc="Personalized diet plans to fuel your workouts."
            />
             <FeatureCard 
              icon={<TrendingUp className="h-6 w-6 text-primary" />} 
              title="Progress Tracking" 
              desc="Monitor your gains with our advanced analytics app."
            />
          </div>

          {/* Center Image */}
          <div className="relative h-[500px] rounded-3xl overflow-hidden border border-white/10 group">
             <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10"></div>
             <img 
              src="https://picsum.photos/id/146/600/800" 
              alt="Feature Athlete" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
            />
            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black to-transparent z-20">
              <span className="text-primary font-bold tracking-widest uppercase text-sm">Next Level</span>
              <h4 className="text-white text-2xl font-bold">Elite Fitness Spaces</h4>
            </div>
          </div>

          {/* Right Column Features */}
          <div className="space-y-6">
            <FeatureCard 
              icon={<Users className="h-6 w-6 text-primary" />} 
              title="Expert Trainers" 
              desc="Work with certified professionals who care."
            />
             <FeatureCard 
              icon={<Crown className="h-6 w-6 text-primary" />} 
              title="Community Support" 
              desc="Join a tribe of like-minded fitness enthusiasts."
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureCard: React.FC<{icon: React.ReactNode, title: string, desc: string}> = ({icon, title, desc}) => (
  <div className="bg-neutral-900/50 p-6 rounded-2xl border border-white/5 hover:border-primary/50 transition-colors group">
    <div className="flex items-center gap-4 mb-3">
      <div className="bg-black p-3 rounded-full border border-white/10 group-hover:border-primary/50 transition-colors">
        {icon}
      </div>
      <h4 className="text-white font-bold text-xl">{title}</h4>
    </div>
    <p className="text-gray-400 text-sm leading-relaxed pl-[4.5rem]">
      {desc}
    </p>
  </div>
)

export default Features;