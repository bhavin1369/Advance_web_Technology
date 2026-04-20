import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/common/Header';
import HomePage from './pages/HomePage';
import ProductDetails from './pages/ProductDetails';
import CartPage from './pages/CartPage';
import { CartProvider } from './context/CartContext';

const footerLinks = {
  Products: ['New Arrivals', 'Best Sellers', 'Tech Series', 'Collections'],
  Essence: ['Our Story', 'Design Philosophy', 'Sustainability', 'Editorial'],
  Support: ['Order Status', 'Returns & Exchanges', 'Care Guide', 'Contact Us'],
};

const Footer = () => (
  <footer className="bg-slate-50 py-24 border-t border-slate-100">
    <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
      <div className="space-y-6">
        <h3 className="text-xl font-black uppercase tracking-tighter">NEXUS.</h3>
        <p className="text-text-muted text-sm font-medium leading-relaxed">Defining the standard of digital lifestyle essentials since 2024.</p>
        <div className="flex gap-4">
           {/* Placeholder for social icons */}
           <div className="w-8 h-8 bg-white rounded-lg shadow-sm border border-slate-100"></div>
           <div className="w-8 h-8 bg-white rounded-lg shadow-sm border border-slate-100"></div>
           <div className="w-8 h-8 bg-white rounded-lg shadow-sm border border-slate-100"></div>
        </div>
      </div>
      {Object.entries(footerLinks).map(([title, links]) => (
        <div key={title} className="space-y-6">
          <h4 className="text-xs font-black uppercase tracking-widest text-text-light">{title}</h4>
          <ul className="space-y-4 text-sm font-bold">
            {links.map(link => (
              <li key={link} className="hover:text-secondary cursor-pointer transition-colors text-text-muted hover:translate-x-1 transition-transform">{link}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="container mt-24 pt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-8">
       <p className="text-[10px] font-black uppercase tracking-widest text-text-light text-center md:text-left">© 2024 Nexus Worldwide. Designed in California. All rights Reserved.</p>
       <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-text-light">
          <span className="cursor-pointer hover:text-primary transition-colors border-b border-transparent hover:border-primary">Privacy Policy</span>
          <span className="cursor-pointer hover:text-primary transition-colors border-b border-transparent hover:border-primary">Terms of Service</span>
       </div>
    </div>
  </footer>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
             <HomePage />
           </motion.div>
        } />
        <Route path="/product/:id" element={
           <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.5 }}>
             <ProductDetails />
           </motion.div>
        } />
        <Route path="/cart" element={
           <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.5 }}>
             <CartPage />
           </motion.div>
        } />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen selection:bg-primary selection:text-white">
          <Header />
          <AnimatedRoutes />
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
};

export default App;
