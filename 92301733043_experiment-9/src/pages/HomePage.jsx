import React from 'react';
import Hero from '../components/home/Hero';
import ProductCard from '../components/product/ProductCard';
import { ArrowLeftRight, CreditCard, ShieldCheck, Zap } from 'lucide-react';

const homeProducts = [
  { id: 101, title: "Luxe Obsidian Headphones", price: 499, category: "Audio", image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=2065&auto=format&fit=crop", discount: 15 },
  { id: 102, title: "Minimalist Slate Watch", price: 299, category: "Accessories", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop", discount: null },
  { id: 103, title: "Pro 4K Cinema Drone", price: 1299, category: "Tech", image: "https://images.unsplash.com/photo-1473968512647-3e44a224fe8f?q=80&w=2070&auto=format&fit=crop", discount: 10 },
  { id: 104, title: "Carbon Fiber Wallet", price: 89, category: "Essentials", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=1974&auto=format&fit=crop", discount: null },
  { id: 105, title: "Studio Soundbar G2", price: 349, category: "Home", image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=2070&auto=format&fit=crop", discount: 20 },
  { id: 106, title: "Ergonomic Desk Lamp", price: 159, category: "Office", image: "https://images.unsplash.com/photo-1534073828943-f801091bb270?q=80&w=1974&auto=format&fit=crop", discount: null },
  { id: 107, title: "Portable OLED Monitor", price: 399, category: "Tech", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=2070&auto=format&fit=crop", discount: 5 },
  { id: 108, title: "Premium Leather Tote", price: 249, category: "Fashion", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1935&auto=format&fit=crop", discount: null },
];

const HomePage = () => {
  return (
    <main className="bg-white">
      <Hero />

      {/* Categories Bar */}
      <div className="container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {['Tech', 'Audio', 'Style', 'Home', 'Office', 'Gaming'].map((cat, i) => (
            <div key={i} className="group cursor-pointer bg-slate-50 border border-transparent hover:border-primary/20 hover:bg-white p-6 rounded-[32px] text-center transition-all duration-300">
              <div className="w-12 h-12 bg-white rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <Zap size={20} className="text-secondary" />
              </div>
              <span className="text-xs font-black uppercase tracking-widest">{cat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Section */}
      <section className="container py-24">
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-16">
          <div className="space-y-4 reveal">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter">
              CURATED <span className="text-secondary underline decoration-8 decoration-secondary/10 underline-offset-8">DROPS</span>
            </h2>
            <p className="text-text-muted max-w-md font-medium">Hand-picked essentials for the modern lifestyle. Quality over quantity, always.</p>
          </div>
          <button className="text-sm font-bold border-b-2 border-primary pb-1 hover:text-secondary hover:border-secondary transition-colors uppercase tracking-widest">
            View All Series
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {homeProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-slate-50 py-24">
        <div className="container grid md:grid-cols-3 gap-12">
          {[
            { icon: <ShieldCheck size={32} />, title: "Full Warranty", desc: "Every product is authenticated and comes with a 2-year international warranty." },
            { icon: <ArrowLeftRight size={32} />, title: "Easy Exchanges", desc: "Don't love it? Swap it easily with our no-questions-asked 30-day policy." },
            { icon: <CreditCard size={32} />, title: "Secure Checkout", desc: "Industry-standard encryption. We never store your full payment details." },
          ].map((item, i) => (
            <div key={i} className="text-center space-y-4">
              <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center mx-auto shadow-sm text-secondary">
                {item.icon}
              </div>
              <h3 className="text-xl font-black">{item.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed max-w-[280px] mx-auto">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="container py-24">
        <div className="bg-primary rounded-[60px] p-12 md:p-24 text-white relative overflow-hidden text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12 shadow-2xl">
          <div className="relative z-10 space-y-6 max-w-xl">
             <h2 className="text-4xl md:text-7xl font-black tracking-tighter leading-none">
               JOIN THE <br />CLUB.
             </h2>
             <p className="text-white/60 text-lg font-medium">Get early priority access to limited edition drops, exclusive events, and 15% off your first order.</p>
             <div className="flex flex-col sm:flex-row gap-4">
               <input type="email" placeholder="nexus@example.com" className="bg-white/10 border border-white/20 rounded-2xl px-6 py-4 flex-1 outline-none focus:bg-white/20 transition-all font-bold placeholder:text-white/30" />
               <button className="bg-white text-primary px-10 py-4 rounded-2xl font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform">Get Access</button>
             </div>
          </div>
          <div className="relative w-full max-w-sm hidden lg:block">
            <div className="absolute inset-0 bg-secondary blur-[100px] opacity-20"></div>
            <img src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=1501&auto=format&fit=crop" className="rounded-[40px] shadow-2xl relative rotate-6" alt="Promo" />
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
