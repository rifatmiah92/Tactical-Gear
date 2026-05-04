import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Filter, Star, Eye, ShoppingCart } from "lucide-react";
import { mockData } from "../lib/mockData";
import { motion, AnimatePresence } from "motion/react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Items() {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(mockData.map(item => item.category))];

  const filteredItems = useMemo(() => {
    return mockData.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#050505] py-12 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header & Controls */}
        <div className="mb-16 border-b border-zinc-800 pb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <span className="text-orange-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Central Hardware Repository</span>
              <h1 className="text-5xl font-black text-white tracking-tighter uppercase mb-4">Tactical Gear</h1>
              <p className="text-zinc-500 font-medium text-lg max-w-lg">Advanced workstation components available for immediate deployment.</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              {/* Search Bar */}
              <div className="relative flex-grow sm:w-80 group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-orange-500 transition-colors" />
                <input
                  type="text"
                  placeholder="SEARCH PROTOCOLS..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-zinc-900 border-2 border-zinc-800 rounded-2xl pl-14 pr-6 py-4 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-orange-500 transition-all placeholder:text-zinc-700"
                />
              </div>

              {/* Category Filter */}
              <div className="relative sm:w-48">
                <Filter className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-zinc-900 border-2 border-zinc-800 rounded-2xl pl-14 pr-6 py-4 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-orange-500 transition-all appearance-none cursor-pointer"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat.toUpperCase()}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {filteredItems.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -12, scale: 1.02 }}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
                    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
                  }}
                  className="bg-gradient-to-b from-zinc-900 to-black rounded-[2.5rem] overflow-hidden border border-zinc-800 flex flex-col group hover:border-orange-500/50 hover:shadow-[0_0_40px_rgba(249,115,22,0.1)] transition-all duration-500 relative"
                >
                  {/* Spotlight Overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" 
                       style={{ 
                         background: "radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(249, 115, 22, 0.08), transparent 80%)" 
                       }}>
                  </div>

                  <div className="relative aspect-[4/3] overflow-hidden m-2 rounded-[2rem] z-10">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-orange-500 text-black px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest border border-white/20 shadow-lg">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-black text-white group-hover:text-orange-500 transition-colors uppercase tracking-tight line-clamp-1">
                        {item.title}
                      </h3>
                      <div className="flex items-center space-x-1 text-orange-400 font-black text-[10px] bg-orange-500/10 px-2 py-1 rounded border border-orange-500/20 shrink-0 uppercase tracking-widest">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{item.rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-zinc-400 text-sm mb-8 flex-grow line-clamp-2 leading-relaxed font-medium">
                      {item.shortDescription}
                    </p>
                    
                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-zinc-800/50">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-[0.2em] mb-1">SECURE ACCESS</span>
                        <span className="text-3xl font-black text-white tracking-tighter shadow-orange-500/10">${item.price}</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            if (!user) {
                              toast.error("Please login to access the cart system.");
                              navigate("/login");
                              return;
                            }
                            addToCart(item);
                          }}
                          className="bg-orange-500 p-4 rounded-xl text-black hover:bg-orange-400 transition-all active:scale-95 group/btn border border-orange-400 shadow-xl"
                        >
                          <ShoppingCart className="w-5 h-5" />
                        </button>
                        <Link
                          to={`/items/${item.id}`}
                          className="bg-zinc-800 p-4 rounded-xl text-zinc-300 hover:bg-zinc-700 transition-all active:scale-95 group/btn border border-zinc-700 shadow-xl"
                        >
                          <Eye className="w-5 h-5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-40 border-2 border-dashed border-zinc-900 rounded-[3rem]">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-zinc-900 rounded-full mb-6 border border-zinc-800">
              <Search className="w-8 h-8 text-zinc-700" />
            </div>
            <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Zero Records Found</h3>
            <p className="text-zinc-600 font-bold uppercase tracking-widest text-xs">Query adjustment recommended. Sector scan yielded no matches.</p>
          </div>
        )}
      </div>
    </div>
  );
}
