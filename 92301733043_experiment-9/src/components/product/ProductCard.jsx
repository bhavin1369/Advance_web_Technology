import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Eye, Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-white rounded-[32px] p-2 hover:shadow-2xl transition-all duration-500 reveal">
      <div className="relative aspect-[1/1.2] rounded-[28px] overflow-hidden bg-slate-100">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300">
            <Heart size={20} />
          </button>
          <button 
            onClick={() => addToCart(product)}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75 shadow-lg"
          >
            <ShoppingBag size={20} />
          </button>
          <Link 
            to={`/product/${product.id}`}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-150"
          >
            <Eye size={20} />
          </Link>
        </div>

        {product.discount && (
          <div className="absolute top-4 left-4 bg-accent text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">
            -{product.discount}%
          </div>
        )}
      </div>

      <div className="p-4 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-text-light uppercase tracking-widest">{product.category}</span>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
            <span className="text-[10px] font-bold">In Stock</span>
          </div>
        </div>
        
        <Link to={`/product/${product.id}`}>
          <h3 className="font-bold text-base group-hover:text-secondary transition-colors line-clamp-1">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-baseline gap-3">
          <span className="text-xl font-black">${product.price}</span>
          {product.discount && (
            <span className="text-xs text-text-light line-through font-medium">
              ${(product.price * 1.25).toFixed(0)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
