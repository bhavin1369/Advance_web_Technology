import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ArrowLeft, ArrowRight, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cart, removeFromCart, totalPrice, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <main className="pt-40 pb-24 min-h-screen bg-white">
        <div className="container text-center space-y-8">
           <div className="w-24 h-24 bg-slate-50 rounded-[40px] flex items-center justify-center mx-auto mb-4">
             <Trash2 size={40} className="text-slate-200" />
           </div>
           <h1 className="text-5xl font-black tracking-tighter">YOUR CART IS <span className="text-text-light italic underline decoration-8 decoration-slate-100 underline-offset-8">EMPTY</span></h1>
           <p className="text-lg text-text-muted font-medium max-w-sm mx-auto">Looks like you haven't added anything to your cart yet. Let's start shopping!</p>
           <Link to="/" className="btn-primary inline-flex py-4 px-10 rounded-full mx-auto">
             Go Exploration
             <ArrowRight />
           </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container">
        <div className="flex items-center gap-4 mb-12 group">
          <Link to="/" className="p-3 bg-slate-50 rounded-2xl group-hover:bg-primary group-hover:text-white transition-all">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-4xl font-black tracking-tighter">SHOPPING BAG ({totalItems})</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-16 items-start">
          {/* List */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="flex gap-6 p-6 bg-slate-50 rounded-[32px] group hover:bg-white border border-transparent hover:border-slate-100 hover:shadow-xl transition-all">
                <div className="w-28 h-36 rounded-2xl overflow-hidden bg-white shrink-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-text-light mb-1 block">{item.category}</span>
                      <h3 className="text-xl font-bold">{item.title}</h3>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-text-light hover:text-accent transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="flex items-center gap-4 bg-white/50 px-4 py-2 rounded-xl text-sm font-bold">
                       Qty: {item.quantity}
                    </div>
                    <div className="text-xl font-black">${item.price * item.quantity}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-slate-50 p-8 rounded-[40px] space-y-8 sticky top-32 border border-slate-100">
            <h2 className="text-2xl font-black tracking-tight">ORDER SUMMARY</h2>
            
            <div className="space-y-4 font-medium">
              <div className="flex justify-between text-text-muted">
                <span>Subtotal</span>
                <span>${totalPrice}</span>
              </div>
              <div className="flex justify-between text-text-muted">
                <span>Shipping</span>
                <span className="text-emerald-500 font-bold uppercase tracking-widest text-xs">Calculated at Checkout</span>
              </div>
              <div className="flex justify-between text-text-muted">
                <span>Tax</span>
                <span>$0.00</span>
              </div>
              <div className="pt-4 border-t border-slate-200 flex justify-between text-xl font-black">
                <span>Total</span>
                <span>${totalPrice}</span>
              </div>
            </div>

            <div className="space-y-4">
              <button className="w-full btn-primary py-5 rounded-3xl justify-center text-lg shadow-2xl shadow-indigo-100 flex items-center gap-3">
                <CreditCard size={20} />
                Secure Checkout
              </button>
              <p className="text-[10px] text-center text-text-light font-bold uppercase tracking-widest">Complimentary Shipping & Returns Included</p>
            </div>

            <div className="pt-6 grid grid-cols-4 gap-4 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all cursor-pointer">
               {/* Add fake payment icons here */}
               <div className="h-6 bg-slate-900 rounded"></div>
               <div className="h-6 bg-slate-900 rounded"></div>
               <div className="h-6 bg-slate-900 rounded"></div>
               <div className="h-6 bg-slate-900 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CartPage;
