import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      {/* Background Accents */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-indigo-50 rounded-full blur-[120px] opacity-60"></div>
      <div className="absolute bottom-[-5%] left-[-2%] w-[400px] h-[400px] bg-rose-50 rounded-full blur-[100px] opacity-40"></div>

      <div className="container grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8 reveal">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-widest">
            <Sparkles size={14} />
            Summer Edition 2024
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black leading-tight tracking-tighter">
            ELEVATE <br />
            <span className="text-secondary italic">YOUR</span> STYLE
          </h1>
          
          <p className="text-lg text-text-muted max-w-lg leading-relaxed">
            Discover a curated collection of ultra-premium tech and lifestyle essentials. 
            Crafted for those who demand excellence in every detail.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button className="btn-primary group">
              Explore Collection
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-3 rounded-xl border border-border-strong font-bold hover:bg-slate-50 transition-colors">
              How it works
            </button>
          </div>

          <div className="flex items-center gap-8 pt-8 border-t border-border mt-12">
            {[
              { val: '20K+', label: 'Premium Items' },
              { val: '99%', label: 'Happy Users' },
              { val: '24h', label: 'Fast Delivery' }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-2xl font-black">{stat.val}</div>
                <div className="text-xs text-text-muted font-semibold uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative group reveal" style={{ animationDelay: '200ms' }}>
          <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop" 
              alt="Model" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
          </div>
          
          {/* Floating Card */}
          <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-2xl max-w-[240px] border border-border animate-bounce-slow">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-12 bg-accent/10 text-accent flex items-center justify-center rounded-2xl">
                <Sparkles />
              </div>
              <div className="text-sm font-bold">Limited Offer Get 20% OFF</div>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-accent w-2/3"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
