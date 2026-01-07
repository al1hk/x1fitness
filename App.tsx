import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Partners from './components/Partners';
import Features from './components/Features';
import Services from './components/Services';
import ClassesGrid from './components/ClassesGrid';
import Experience from './components/Experience';
import Trainers from './components/Trainers';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black font-sans selection:bg-primary selection:text-black">
      <Navbar />
      <Hero />
      <Partners />
      <Features />
      <Services />
      <ClassesGrid />
      <Experience />
      <Trainers />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;