import React from 'react';
import { Dumbbell, Instagram, Linkedin, Twitter, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* CTA Banner */}
        <div className="bg-primary rounded-[3rem] p-12 md:p-16 text-center relative overflow-hidden mb-20 group">
          <div className="relative z-10">
             <h2 className="text-4xl md:text-6xl font-black text-black mb-6">CONNECT ENGAGE TRANSFORM</h2>
             <p className="text-neutral-800 font-medium mb-8 max-w-2xl mx-auto">Join A Vibrant Community For Fuel Motivation, Engagement Drives Progress, And Transformation.</p>
             
             <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
               <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-6 py-3 rounded-full border-none focus:ring-2 focus:ring-black bg-white"
               />
               <button className="bg-black text-white font-bold px-8 py-3 rounded-full hover:bg-neutral-800 transition-colors">
                 Join Now
               </button>
             </form>
          </div>
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        </div>

        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
               <Dumbbell className="h-8 w-8 text-primary" />
               <span className="text-2xl font-bold tracking-tighter text-white">X1<span className="text-primary">FITNESS</span></span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Your Go-To For Personalized Workouts, Meal Plans, And Expert Fitness Advice.
            </p>
          </div>

          <div className="col-span-1 md:col-span-2 flex flex-col items-center">
             <h4 className="text-white font-bold mb-6">Follow Us On</h4>
             <div className="flex gap-6">
               <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-primary hover:text-black text-white transition-colors"><Facebook className="h-5 w-5" /></a>
               <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-primary hover:text-black text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
               <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-primary hover:text-black text-white transition-colors"><Instagram className="h-5 w-5" /></a>
               <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-primary hover:text-black text-white transition-colors"><Twitter className="h-5 w-5" /></a>
             </div>
             <div className="mt-8 flex gap-8 text-sm font-medium text-gray-400">
                <a href="#" className="hover:text-primary transition-colors">Home</a>
                <a href="#" className="hover:text-primary transition-colors">About</a>
                <a href="#" className="hover:text-primary transition-colors">Features</a>
                <a href="#" className="hover:text-primary transition-colors">Service</a>
                <a href="#" className="hover:text-primary transition-colors">Exercise</a>
             </div>
          </div>

          <div className="col-span-1 md:col-span-1 md:text-right">
             <h4 className="text-white font-bold mb-6">Contact</h4>
             <div className="text-gray-500 text-sm space-y-2">
               <p>Monday-Sunday</p>
               <p>8:00 AM - 9:00 PM</p>
               <p className="mt-4 text-primary">FitFusion@gmail.com</p>
             </div>
          </div>
        </div>

        <div className="text-center text-gray-600 text-xs">
          © 2024 X1 Fitness. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;