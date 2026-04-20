import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, X, Heart, Command } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { totalItems } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
      isScrolled ? 'py-3 glass' : 'py-6 bg-transparent'
    }`}>
      <div className="container flex items-center justify-between gap-8">
        {/* Left: Brand */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 bg-primary text-white flex items-center justify-center rounded-xl shadow-lg group-hover:rotate-12 transition-transform">
            <Command size={20} />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase">Nexus</span>
        </Link>

        {/* Center: Navigation */}
        <nav className="hidden lg:flex items-center gap-10">
          {['New Arrivals', 'Mens', 'Womens', 'Collections'].map((item) => (
            <Link 
              key={item} 
              to="/search" 
              className="text-sm font-semibold text-text-muted hover:text-primary relative transition-colors group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-300"></span>
            </Link>
          ))}
        </nav>

        {/* Right: Tools */}
        <div className="flex items-center gap-4 md:gap-6">
          <div className="hidden sm:flex items-center bg-slate-100 rounded-full px-4 py-2 hover:bg-slate-200 transition-colors cursor-pointer group">
            <Search size={16} className="text-text-muted group-hover:text-primary" />
            <input 
              type="text" 
              placeholder="Search aesthetics..." 
              className="bg-transparent border-none outline-none text-xs ml-3 w-32 focus:w-48 transition-all"
            />
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2.5 hover:bg-slate-100 rounded-full transition-colors relative">
              <Heart size={20} />
            </button>
            <Link to="/cart" className="p-2.5 hover:bg-slate-100 rounded-full transition-colors relative">
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-accent text-white text-[8px] font-bold flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>
            <button className="hidden md:flex p-2.5 hover:bg-slate-100 rounded-full transition-colors">
              <User size={20} />
            </button>
            <button className="lg:hidden p-2.5">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
