import React from 'react';

const ClassesGrid: React.FC = () => {
  const classes = [
    { title: "Barbell Basics", img: "https://picsum.photos/id/342/600/600" },
    { title: "Kettlebell Masterclass", img: "https://picsum.photos/id/1025/600/600" },
    { title: "Cardio Power Boost", img: "https://picsum.photos/id/1070/600/600" },
    { title: "Hypertrophy", img: "https://picsum.photos/id/338/600/600" },
    { title: "Rope Climbing", img: "https://picsum.photos/id/998/600/600" }, // Closest approximation
    { title: "TRX Suspension", img: "https://picsum.photos/id/804/600/600" },
  ];

  return (
    <section id="exercise" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4">TRAIN SMARTER<br />UNLEASH YOUR POTENTIAL</h2>
          <p className="text-gray-400">Unlock Your Full Potential With Our Expertly Designed Courses.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classes.map((item, index) => (
            <div key={index} className="group relative rounded-3xl overflow-hidden aspect-square border border-white/10 cursor-pointer">
              {/* Image */}
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
              
              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-primary/20 rounded-bl-3xl border-b border-l border-primary/50 group-hover:bg-primary transition-colors"></div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h3 className="text-primary font-bold tracking-wider uppercase mb-1 text-sm opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-100">
                  Class 0{index + 1}
                </h3>
                <h4 className="text-white text-2xl font-bold group-hover:text-primary transition-colors">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClassesGrid;