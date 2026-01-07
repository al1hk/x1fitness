import React, { useState } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <Dumbbell className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold tracking-tighter text-white">X1<span className="text-primary">FITNESS</span></span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#" className="text-white hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium">Home</a>
              <a href="#about" className="text-gray-300 hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium">About</a>
              <a href="#features" className="text-gray-300 hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium">Features</a>
              <a href="#service" className="text-gray-300 hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium">Service</a>
              <a href="#exercise" className="text-gray-300 hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium">Exercise</a>
            </div>
          </div>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-white hover:text-primary font-medium text-sm transition-colors">
              Contact Us
            </button>
            <button className="bg-primary text-black hover:bg-lime-400 px-6 py-2.5 rounded-full font-bold text-sm transition-transform hover:scale-105">
              Get Started
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-neutral-900 border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="text-white block px-3 py-2 rounded-md text-base font-bold">Home</a>
            <a href="#about" className="text-gray-300 block px-3 py-2 rounded-md text-base font-medium">About</a>
            <a href="#features" className="text-gray-300 block px-3 py-2 rounded-md text-base font-medium">Features</a>
            <a href="#service" className="text-gray-300 block px-3 py-2 rounded-md text-base font-medium">Service</a>
            <div className="mt-4 flex flex-col gap-3 px-3">
              <button className="w-full bg-primary text-black py-3 rounded-full font-bold">Get Started</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;