import React, { useState } from 'react';
import { Search, ShoppingCart, User, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { totalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="glass sticky top-0 z-50 py-3 mb-4">
      <div className="container flex items-center justify-between gap-8">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-200">
            S
          </div>
          <span className="text-2xl font-black tracking-tight hidden sm:block">
            SHOP<span className="text-primary">LUXE</span>
          </span>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl relative group hidden md:block">
          <input
            type="text"
            placeholder="Search for products, brands and more..."
            className="w-full bg-slate-100 border-none rounded-full py-3 px-12 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={20} />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-2 cursor-pointer hover:text-primary transition-colors group">
            <User size={20} />
            <span className="font-semibold text-sm">Account</span>
            <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
          </div>

          <div className="relative cursor-pointer hover:text-primary transition-colors">
            <ShoppingCart size={24} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-secondary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                {totalItems}
              </span>
            )}
          </div>

          <button 
            className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden container mt-3 pb-2">
        <div className="relative">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full bg-slate-100 border-none rounded-xl py-2 px-10 focus:ring-2 focus:ring-primary/20 outline-none"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
