import React from 'react';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-[20px] p-4 shadow-sm hover:shadow-xl transition-all duration-300 group product-card border border-transparent hover:border-slate-100 relative overflow-hidden"
    >
      <button className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full shadow-sm hover:text-red-500 transition-colors">
        <Heart size={18} />
      </button>

      {/* Image Container */}
      <div className="relative aspect-square mb-4 overflow-hidden rounded-xl bg-slate-50">
        <img 
          src={product.image} 
          alt={product.title}
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
        />
        {product.discount && (
          <div className="absolute bottom-2 left-2 bg-secondary text-white text-[10px] font-bold px-2 py-1 rounded-md">
            {product.discount}% OFF
          </div>
        )}
      </div>

      {/* Content */}
      <div className="space-y-2">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={12} 
              className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-slate-300"} 
            />
          ))}
          <span className="text-[10px] text-text-muted font-medium">({product.reviews})</span>
        </div>

        <h3 className="font-semibold text-sm line-clamp-2 min-h-[40px] group-hover:text-primary transition-colors">
          {product.title}
        </h3>

        <div className="flex items-end justify-between pt-2">
          <div className="flex flex-col">
            <span className="text-[10px] text-text-muted line-through font-medium">
              ${(product.price * 1.2).toFixed(2)}
            </span>
            <span className="text-lg font-bold">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <button 
            onClick={() => addToCart(product)}
            className="bg-primary text-white p-2.5 rounded-xl hover:bg-primary-hover shadow-lg shadow-blue-100 active:scale-95 transition-all"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
