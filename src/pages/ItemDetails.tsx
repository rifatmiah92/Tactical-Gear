import React, { useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Star, ShoppingCart, ShieldCheck, Truck, RefreshCw } from "lucide-react";
import { mockData } from "../lib/mockData";
import { motion } from "motion/react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();

  const item = useMemo(() => mockData.find(i => i.id === id), [id]);

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#050505]">
        <h2 className="text-3xl font-black mb-4 uppercase tracking-tighter text-white">Resource not found</h2>
        <Link to="/items" className="text-orange-500 font-black uppercase text-xs tracking-widest hover:underline flex items-center">
          <ArrowLeft className="w-4 h-4 mr-2" /> Return to Index
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#050505] min-h-screen text-zinc-100">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Breadcrumbs / Back button */}
        <button 
          onClick={() => navigate(-1)}
          className="group inline-flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 hover:text-orange-500 mb-12 transition-colors"
        >
          <div className="p-3 bg-zinc-900 rounded-xl mr-4 group-hover:bg-zinc-800 transition-colors border border-zinc-800 group-hover:border-orange-500/30">
            <ArrowLeft className="w-4 h-4" />
          </div>
          Return to browsing
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Image Gallery */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl relative group ring-1 ring-white/5">
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-8 left-8">
                 <span className="bg-orange-500 text-black text-[10px] font-black px-6 py-3 rounded-full uppercase tracking-widest shadow-[0_0_20px_rgba(249,115,22,0.4)]">ORIGINAL HARDWARE</span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
               {[...Array(4)].map((_, i) => (
                 <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 cursor-pointer hover:border-orange-500/50 transition-all opacity-40 hover:opacity-100 ring-1 ring-transparent hover:ring-orange-500/20">
                    <img src={`${item.image}&sig=${i + 10}`} className="w-full h-full object-cover" alt="view" />
                 </div>
               ))}
            </div>
          </motion.div>

          {/* Details Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="mb-10">
              <div className="flex items-center space-x-6 mb-6">
                <span className="px-4 py-1.5 bg-orange-500/10 text-orange-500 border border-orange-500/20 rounded-lg text-[10px] font-black uppercase tracking-[0.2em]">
                  {item.category}
                </span>
                <div className="flex items-center space-x-2 text-orange-500 font-black text-xs tracking-widest uppercase">
                  <Star className="w-3 h-3 fill-current" />
                  <span>{item.rating} QUALITY GRADE</span>
                </div>
              </div>
              <h1 className="text-6xl font-black text-white mb-6 tracking-tighter leading-[0.9] uppercase">
                {item.title}
              </h1>
              <div className="flex items-baseline space-x-4 mb-10">
                <span className="text-5xl font-black text-white tracking-tighter">${item.price}</span>
                <span className="text-zinc-700 line-through text-xl font-bold tracking-tighter">${(item.price * 1.2).toFixed(0)}</span>
              </div>
              <p className="text-zinc-300 text-xl leading-relaxed font-medium mb-10 border-l-4 border-orange-500 pl-8 italic bg-orange-500/5 py-4 rounded-r-2xl">
                {item.fullDescription}
              </p>
            </div>

            {/* Specifications */}
            <div className="mb-12">
              <h3 className="text-[10px] uppercase font-black tracking-[0.4em] text-zinc-600 mb-8">Hardware Specs</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {item.specs.map((spec, idx) => (
                  <div key={idx} className="flex items-center space-x-4 p-5 bg-zinc-900 rounded-2xl border border-zinc-800 group hover:border-zinc-700 transition-colors">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full shadow-[0_0_10px_rgba(249,115,22,0.5)]"></div>
                    <span className="text-zinc-400 font-bold uppercase text-[10px] tracking-widest">{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <button 
                onClick={() => {
                  if (!user) {
                    toast.error("Please login to access the cart system.");
                    navigate("/login");
                    return;
                  }
                  addToCart(item);
                }}
                className="flex-grow bg-orange-500 text-black px-10 py-6 rounded-2xl font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center hover:bg-orange-400 transition-all shadow-2xl shadow-orange-500/20 active:scale-95"
              >
                <ShoppingCart className="w-4 h-4 mr-3" />
                Initialize Order
              </button>
              <button className="px-10 py-6 border-2 border-zinc-800 bg-zinc-900 text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:bg-zinc-800 transition-all hover:border-zinc-700">
                Register Whishlist
              </button>
            </div>

            {/* Seller Info / Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 pt-16 border-t border-zinc-900">
               <div className="text-center sm:text-left">
                  <Truck className="w-5 h-5 text-orange-500 mb-4 mx-auto sm:mx-0" />
                  <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Priority Shipping</h4>
                  <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mt-2">v.2 global dispatch</p>
               </div>
               <div className="text-center sm:text-left">
                  <ShieldCheck className="w-5 h-5 text-orange-500 mb-4 mx-auto sm:mx-0" />
                  <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Protocol Shield</h4>
                  <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mt-2">24 month tech backup</p>
               </div>
               <div className="text-center sm:text-left">
                  <RefreshCw className="w-5 h-5 text-orange-500 mb-4 mx-auto sm:mx-0" />
                  <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Recall Support</h4>
                  <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mt-2">Zero-hassle swap</p>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
