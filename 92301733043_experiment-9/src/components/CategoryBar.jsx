import React from 'react';
import { Smartphone, Laptop, Tv, Shirt, Home, Zap, Clock, Star } from 'lucide-react';

const categories = [
  { name: 'Mobiles', icon: <Smartphone size={20} />, color: 'bg-blue-50 text-blue-600' },
  { name: 'Fashion', icon: <Shirt size={20} />, color: 'bg-pink-50 text-pink-600' },
  { name: 'Electronics', icon: <Laptop size={20} />, color: 'bg-indigo-50 text-indigo-600' },
  { name: 'Home', icon: <Home size={20} />, color: 'bg-orange-50 text-orange-600' },
  { name: 'Appliances', icon: <Tv size={20} />, color: 'bg-red-50 text-red-600' },
  { name: 'Deals', icon: <Zap size={20} />, color: 'bg-yellow-50 text-yellow-600' },
  { name: 'Recent', icon: <Clock size={20} />, color: 'bg-emerald-50 text-emerald-600' },
  { name: 'Top Rated', icon: <Star size={20} />, color: 'bg-purple-50 text-purple-600' },
];

const CategoryBar = () => {
  return (
    <div className="container overflow-x-auto no-scrollbar py-4 mb-4">
      <div className="flex gap-4 md:gap-8 min-w-max pb-2">
        {categories.map((cat, idx) => (
          <div 
            key={idx} 
            className="flex flex-col items-center gap-2 group cursor-pointer"
          >
            <div className={`w-14 h-14 ${cat.color} rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg shadow-sm`}>
              {cat.icon}
            </div>
            <span className="text-xs font-bold text-text-muted group-hover:text-primary transition-colors uppercase tracking-wider">
              {cat.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryBar;
