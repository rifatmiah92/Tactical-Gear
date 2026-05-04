import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShieldCheck, CreditCard, Send, CheckCircle2, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    setIsProcessing(false);
    setIsSuccess(true);
    clearCart();
    toast.success('Transaction Verified. Deployment Initialized.');
  };

  if (cartItems.length === 0 && !isSuccess) {
    navigate('/cart');
    return null;
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-24 h-24 bg-orange-500/10 rounded-[2rem] border border-orange-500/20 flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(249,115,22,0.1)]">
            <CheckCircle2 className="w-12 h-12 text-orange-500" />
          </div>
          <h2 className="text-4xl font-black text-white mb-4 uppercase tracking-tighter">Auth Verified</h2>
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px] mb-10 leading-loose">Deployment confirmed. Your hardware is being prepared for secure extraction to your coordinates. Access logs have been updated.</p>
          <button 
            onClick={() => navigate('/')}
            className="inline-flex items-center bg-zinc-900 border border-zinc-800 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:bg-zinc-800 transition-all active:scale-95"
          >
            Return to Command Center
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-16">
           <button 
            onClick={() => navigate('/cart')}
            className="group flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 hover:text-orange-500 transition-colors"
          >
             <ArrowLeft className="w-4 h-4 mr-3" /> Reconfigure Order
          </button>
          <div className="flex items-center space-x-4 bg-orange-500/10 px-4 py-2 rounded-xl border border-orange-500/20">
             <ShieldCheck className="w-4 h-4 text-orange-500" />
             <span className="text-orange-500 text-[10px] font-black uppercase tracking-widest">SECURE PROTOCOL ACTIVE</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="mb-12">
              <h1 className="text-5xl font-black text-white tracking-tighter uppercase mb-4">Transaction Auth</h1>
              <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs">Verify payment credentials to initialize high-priority deployment.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-6 bg-zinc-900/30 p-8 rounded-[2.5rem] border border-zinc-800/50 shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-1">Agent Identity</label>
                    <input required type="text" placeholder="FULL NAME" className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-6 py-4 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-orange-500 transition-all placeholder:text-zinc-700 font-mono" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-1">Secure Comms</label>
                    <input required type="email" placeholder="EMAIL ADDRESS" className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-6 py-4 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-orange-500 transition-all placeholder:text-zinc-700 font-mono" />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-1">Extraction Address</label>
                  <input required type="text" placeholder="SHIPPING COORDINATES" className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-6 py-4 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-orange-500 transition-all placeholder:text-zinc-700 font-mono" />
                </div>
              </div>

              <div className="space-y-6 bg-zinc-900/30 p-8 rounded-[2.5rem] border border-zinc-800/50 shadow-2xl">
                <div className="flex items-center justify-between mb-2">
                   <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-1">Payment Method</label>
                   <div className="flex space-x-4">
                      <CreditCard className="w-5 h-5 text-zinc-700" />
                   </div>
                </div>
                
                <div className="space-y-6">
                   <div className="relative group">
                      <input required type="text" placeholder="CARD NUMBER" className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-6 py-4 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-orange-500 transition-all placeholder:text-zinc-700 font-mono tracking-[0.3em]" />
                   </div>
                   <div className="grid grid-cols-2 gap-6">
                      <input required type="text" placeholder="MM/YY" className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-6 py-4 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-orange-500 transition-all placeholder:text-zinc-700 font-mono" />
                      <input required type="text" placeholder="CVV" className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-6 py-4 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-orange-500 transition-all placeholder:text-zinc-700 font-mono" />
                   </div>
                </div>
              </div>

              <button 
                disabled={isProcessing}
                className="w-full bg-orange-500 text-black py-8 rounded-[2rem] font-black text-xs uppercase tracking-[0.5em] flex items-center justify-center hover:bg-orange-400 transition-all shadow-2xl shadow-orange-500/20 active:scale-95 disabled:opacity-50 disabled:cursor-wait mt-12"
              >
                {isProcessing ? (
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="w-6 h-6 border-2 border-black border-t-transparent rounded-full"
                  />
                ) : (
                  <>Authorize Transaction <Send className="w-4 h-4 ml-4" /></>
                )}
              </button>
            </form>
          </div>

          {/* Summary Side */}
          <div className="lg:col-span-5">
            <div className="sticky top-12 bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-3xl p-10 shadow-2xl">
               <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-8 border-b border-zinc-800 pb-6 italic">Operation Summary</h3>
               <div className="space-y-6 mb-10 max-h-[300px] overflow-y-auto pr-4 scrollbar-hide">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-xs font-bold uppercase tracking-widest group">
                      <div className="flex flex-col">
                        <span className="text-white group-hover:text-orange-500 transition-colors">{item.title}</span>
                        <span className="text-zinc-600 text-[9px] mt-1">x{item.quantity} UNITS</span>
                      </div>
                      <span className="text-zinc-400 font-mono">${(item.price * item.quantity).toFixed(0)}</span>
                    </div>
                  ))}
               </div>
               <div className="space-y-4 border-t border-zinc-800 pt-8">
                  <div className="flex justify-between text-[10px] font-black text-zinc-500 uppercase tracking-widest">
                    <span>Logistics Fee</span>
                    <span className="text-zinc-300 font-mono">$0.00</span>
                  </div>
                  <div className="flex justify-between text-[10px] font-black text-zinc-500 uppercase tracking-widest">
                    <span>Priority Surcharge</span>
                    <span className="text-zinc-300 font-mono">$0.00</span>
                  </div>
                  <div className="flex justify-between items-end pt-6">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-black text-orange-500/50 uppercase tracking-[0.3em] mb-1">Final Settlement</span>
                      <span className="text-5xl font-black text-white tracking-tighter">${cartTotal.toFixed(0)}</span>
                    </div>
                  </div>
               </div>
               
               <div className="mt-12 p-6 bg-orange-500/5 rounded-2xl border border-orange-500/10 flex items-center space-x-4">
                  <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center shrink-0">
                     <ShieldCheck className="w-5 h-5 text-orange-500" />
                  </div>
                  <p className="text-[9px] font-black text-zinc-500 leading-relaxed uppercase tracking-widest italic">Encrypted by the highest tactical standards. No data persistence detected.</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
