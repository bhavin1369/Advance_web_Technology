import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Heart, Star, ChevronRight, Shield, Truck, RefreshCcw } from 'lucide-react';
import { useCart } from '../context/CartContext';

const demoProducts = {
  "101": { id: 101, title: "Luxe Obsidian Headphones", price: 499, category: "Audio", description: "Experience audio like never before. The Obsidian G5 features our proprietary spatial audio engine, active hybrid noise cancellation, and a battery life that spans the globe. Crafted with aircraft-grade aluminum and memory-foam cushions wrapped in vegan leather.", features: ["40h Battery Life", "Spatial Audio", "Hybrid ANC", "USB-C Fast Charging"], image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=2065&auto=format&fit=crop" },
  "default": { id: 0, title: "Premium Essential Item", price: 199, category: "Lifestyle", description: "Our essential collection focuses on the intersection of utility and minimalism. Built to last and designed to be timeless.", features: ["Eco-friendly Materials", "Precision Engineered", "Limited Edition"], image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop" }
};

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = demoProducts[id] || demoProducts["default"];
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);

  return (
    <main className="pt-24 pb-20 bg-white">
      <div className="container">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-text-light mb-8">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight size={10} />
          <Link to="/search" className="hover:text-primary transition-colors">{product.category}</Link>
          <ChevronRight size={10} />
          <span className="text-text-main">{product.title}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden bg-slate-50 border border-slate-100">
              <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-slate-50 cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                  <img src={product.image} className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="space-y-10">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                 <span className="badge badge-sale">New Content</span>
                 <div className="flex items-center gap-1 text-yellow-500">
                    <Star size={14} className="fill-current" />
                    <Star size={14} className="fill-current" />
                    <Star size={14} className="fill-current" />
                    <Star size={14} className="fill-current" />
                    <Star size={14} className="fill-current" />
                    <span className="text-xs font-black text-text-main ml-2">4.9 (120 Reviews)</span>
                 </div>
              </div>
              <h1 className="text-5xl font-black tracking-tighter">{product.title}</h1>
              <div className="text-3xl font-black">${product.price}</div>
              <p className="text-text-muted leading-relaxed font-medium">{product.description}</p>
            </div>

            {/* Config options */}
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black uppercase tracking-widest">Select Variant</span>
                  <span className="text-xs font-bold text-secondary cursor-pointer hover:underline">Size Guide</span>
                </div>
                <div className="flex gap-3">
                  {['S', 'M', 'L', 'XL'].map(size => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-14 h-14 rounded-2xl font-black border-2 transition-all ${
                        selectedSize === size ? 'border-primary bg-primary text-white' : 'border-slate-100 hover:border-slate-300'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex items-center border-2 border-slate-100 rounded-2xl px-4 py-2">
                   <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-8 h-8 flex items-center justify-center font-bold text-xl">-</button>
                   <span className="px-6 font-black">{quantity}</span>
                   <button onClick={() => setQuantity(quantity + 1)} className="w-8 h-8 flex items-center justify-center font-bold text-xl">+</button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button 
                onClick={() => addToCart(product)}
                className="flex-1 btn-primary py-5 rounded-3xl justify-center text-lg shadow-xl shadow-slate-200"
              >
                <ShoppingBag />
                Add to Cart
              </button>
              <button className="w-16 h-16 rounded-3xl border-2 border-slate-100 flex items-center justify-center hover:bg-rose-50 hover:border-rose-100 hover:text-rose-500 transition-all">
                <Heart size={24} />
              </button>
            </div>

            {/* Badges */}
            <div className="grid grid-cols-3 gap-4 pt-10 border-t border-border">
               {[
                 { icon: <Truck size={18} />, text: "Free Fast Shipping" },
                 { icon: <Shield size={18} />, text: "2 Year Warranty" },
                 { icon: <RefreshCcw size={18} />, text: "30 Day Return" }
               ].map((b, i) => (
                 <div key={i} className="flex flex-col items-center gap-2 text-center text-text-muted">
                    <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center">{b.icon}</div>
                    <span className="text-[10px] font-bold uppercase tracking-widest">{b.text}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetails;
