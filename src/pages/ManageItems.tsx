import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { Trash2, ExternalLink, Settings, LayoutList, Plus } from "lucide-react";
import { mockData as initialData } from "../lib/mockData";
import { motion, AnimatePresence } from "motion/react";

export default function ManageItems() {
  const [items, setItems] = useState(initialData);

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to remove "${title}"?`)) {
      setItems(prev => prev.filter(item => item.id !== id));
      toast.success(`${title} removed from inventory.`);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-b border-zinc-800 pb-12">
          <div>
             <span className="text-orange-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Fleet Logistics Management</span>
             <div className="flex items-center space-x-4">
                <Settings className="w-10 h-10 text-orange-500 animate-[spin_4s_linear_infinite]" />
                <h1 className="text-5xl font-black text-white tracking-tighter uppercase leading-none">Command Center</h1>
             </div>
             <p className="text-zinc-500 font-medium text-lg mt-4 max-w-lg">Modify active hardware assignments and resource synchronization.</p>
          </div>
          <Link 
            to="/items/add" 
            className="inline-flex items-center bg-orange-500 text-black px-10 py-5 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-orange-400 transition-all shadow-xl shadow-orange-500/10 active:scale-95"
          >
            <Plus className="w-4 h-4 mr-2" /> Initialize New Unit
          </Link>
        </div>

        {/* Table/List View */}
        <div className="bg-zinc-900 rounded-[2.5rem] shadow-2xl border border-zinc-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-separate border-spacing-0">
              <thead>
                <tr className="bg-zinc-800/50">
                  <th className="px-10 py-8 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 border-b border-zinc-700">Hardware Unit</th>
                  <th className="px-10 py-8 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 border-b border-zinc-700">Sector</th>
                  <th className="px-10 py-8 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 border-b border-zinc-700">Valuation</th>
                  <th className="px-10 py-8 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 border-b border-zinc-700 text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                <AnimatePresence mode="popLayout">
                  {items.map((item) => (
                    <motion.tr
                      key={item.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="group hover:bg-zinc-800/30 transition-colors"
                    >
                      <td className="px-10 py-8">
                        <div className="flex items-center space-x-6">
                          <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-16 h-16 rounded-2xl object-cover border border-zinc-700 grayscale group-hover:grayscale-0 transition-all group-hover:scale-105 duration-500"
                          />
                          <div>
                            <div className="font-black text-white group-hover:text-orange-500 transition-colors uppercase tracking-tight text-lg line-clamp-1">{item.title}</div>
                            <div className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mt-1">UNIT_ID: #{item.id.slice(0, 8)}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <span className="px-4 py-1.5 bg-zinc-800 text-zinc-400 border border-zinc-700 rounded-lg text-[10px] font-black uppercase tracking-widest">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-10 py-8">
                        <span className="font-black text-white tracking-tighter text-xl">${item.price}</span>
                      </td>
                      <td className="px-10 py-8">
                        <div className="flex items-center justify-end space-x-3">
                          <Link
                            to={`/items/${item.id}`}
                            className="p-4 text-zinc-500 hover:text-orange-500 hover:bg-zinc-800 rounded-xl transition-all border border-transparent hover:border-zinc-700"
                            title="Inspect"
                          >
                            <ExternalLink className="w-5 h-5" />
                          </Link>
                          <button
                            onClick={() => handleDelete(item.id, item.title)}
                            className="p-4 text-zinc-500 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all border border-transparent hover:border-red-500/20"
                            title="Decommission"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
          
          {items.length === 0 && (
            <div className="text-center py-40 border-t border-zinc-800">
               <div className="w-20 h-20 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6 border border-zinc-700">
                  <LayoutList className="w-10 h-10 text-zinc-600" />
               </div>
               <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Mainframe Database Purged</h3>
               <p className="text-zinc-600 font-bold uppercase tracking-widest text-xs">No active hardware records found in the current sector.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
