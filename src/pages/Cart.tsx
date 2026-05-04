import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="w-24 h-24 bg-zinc-900 rounded-[2rem] border border-zinc-800 flex items-center justify-center mx-auto mb-8 shadow-2xl">
            <ShoppingBag className="w-10 h-10 text-zinc-700" />
          </div>
          <h2 className="text-4xl font-black text-white mb-4 uppercase tracking-tighter">Manifest Empty</h2>
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs mb-10">Sector scan indicates no hardware currently staged for deployment.</p>
          <Link 
            to="/items" 
            className="inline-flex items-center bg-orange-500 text-black px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:bg-orange-400 transition-all active:scale-95"
          >
            <ArrowLeft className="w-4 h-4 mr-3" /> Return to Repository
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-end justify-between mb-16 border-b border-zinc-800 pb-12">
          <div>
            <span className="text-orange-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Deployment Log</span>
            <h1 className="text-5xl font-black text-white tracking-tighter uppercase">Hardware Staging</h1>
          </div>
          <div className="text-right">
             <span className="text-zinc-600 font-bold uppercase tracking-widest text-[10px] block mb-2">Operations Total</span>
             <span className="text-4xl font-black text-white tracking-tighter">${cartTotal.toFixed(0)}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 mb-12">
          <AnimatePresence mode="popLayout">
            {cartItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-zinc-900/50 rounded-[2rem] p-6 border border-zinc-800 flex flex-col md:flex-row items-center gap-8 group hover:border-zinc-700 transition-all"
              >
                <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0 border border-zinc-800">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                
                <div className="flex-grow text-center md:text-left">
                  <span className="text-orange-500 text-[9px] font-black uppercase tracking-widest">{item.category}</span>
                  <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">{item.title}</h3>
                  <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest line-clamp-1">{item.shortDescription}</p>
                </div>

                <div className="flex items-center gap-4 bg-black/40 p-2 rounded-2xl border border-zinc-800">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg transition-all"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-black text-lg text-white font-mono">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg transition-all"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-col items-end shrink-0 min-w-[120px]">
                  <span className="text-2xl font-black text-white tracking-tighter">${(item.price * item.quantity).toFixed(0)}</span>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-[9px] font-black text-red-500 uppercase tracking-widest mt-2 hover:text-red-400 flex items-center transition-colors"
                  >
                    <Trash2 className="w-3 h-3 mr-1" /> Decommission
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-8 pt-12 border-t border-zinc-800 mt-12">
           <Link 
            to="/items" 
            className="group flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 hover:text-orange-500 transition-colors"
          >
             <ArrowLeft className="w-4 h-4 mr-3" /> Resume Procurement
          </Link>
          
          <button 
            onClick={() => navigate('/checkout')}
            className="w-full sm:w-auto bg-orange-500 text-black px-12 py-6 rounded-2xl font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center hover:bg-orange-400 transition-all shadow-2xl shadow-orange-500/20 active:scale-95"
          >
            Finalize Deployment <ArrowRight className="w-4 h-4 ml-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
