import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    title: "New Summer Collection",
    subtitle: "Up to 40% OFF on all items",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
    color: "from-blue-600 to-indigo-700"
  },
  {
    title: "Tech Revolution 2024",
    subtitle: "Exclusive deals on latest smartphones",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop",
    color: "from-slate-800 to-slate-900"
  },
  {
    title: "Home Makeover Sale",
    subtitle: "Modern furniture starting at $99",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2070&auto=format&fit=crop",
    color: "from-orange-500 to-amber-600"
  }
];

const Carousel = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prev = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container mb-8">
      <div className="relative h-[300px] md:h-[450px] w-full overflow-hidden rounded-[30px] shadow-2xl">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out transform ${
              idx === current ? "opacity-100 scale-100" : "opacity-0 scale-110 pointer-events-none"
            }`}
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} opacity-60 z-10`} />
            <img 
              src={slide.image} 
              className="w-full h-full object-cover"
              alt={slide.title}
            />
            <div className="absolute inset-0 z-20 flex flex-col justify-center px-8 md:px-16 text-white max-w-2xl">
              <span className="text-secondary font-bold tracking-widest uppercase mb-2 animate-fade-in">Limited Offer</span>
              <h2 className="text-4xl md:text-6xl font-black mb-4 leading-tight">{slide.title}</h2>
              <p className="text-lg md:text-xl text-white/90 mb-8">{slide.subtitle}</p>
              <button className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition-transform w-max">
                Shop Now
              </button>
            </div>
          </div>
        ))}

        {/* Controls */}
        <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-all">
          <ChevronLeft size={24} />
        </button>
        <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-all">
          <ChevronRight size={24} />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {slides.map((_, i) => (
            <div 
              key={i} 
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${i === current ? "w-8 bg-white" : "w-2 bg-white/40"}`} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Carousel;
