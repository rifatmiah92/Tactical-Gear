import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Cpu, Zap, Shield, Star, Mail } from "lucide-react";
import { motion } from "motion/react";

export default function Home() {
  const features = [
    {
      title: "Hyper-Speed",
      desc: "Lightning-fast processing speeds for intensive professional tasks.",
      icon: Cpu,
      color: "bg-zinc-800 text-orange-500"
    },
    {
      title: "Iron Shield",
      desc: "Military-grade encryption integrated into every single device hardware.",
      icon: Shield,
      color: "bg-zinc-800 text-orange-500"
    },
    {
      title: "Global Sync",
      desc: "Seamlessly sync your workstation across all mobile and cloud devices.",
      icon: Zap,
      color: "bg-zinc-800 text-orange-500"
    }
  ];

  const testimonials = [
    {
      name: "Alex Johnson",
      role: "Lead Engineer",
      text: "The Quantum X1 is exactly what I needed for my remote setup. Flawless performance.",
      rating: 5
    },
    {
      name: "Sarah Chen",
      role: "Creative Director",
      text: "Incredible build quality. It feels like premium hardware from the cyberpunk future.",
      rating: 5
    },
    {
      name: "Michael Ross",
      role: "Tech Enthusiast",
      text: "Premium design, intuitive UX. TechCore is my go-to for all new hardware acquisitions.",
      rating: 4
    }
  ];

  return (
    <div className="overflow-hidden bg-[#050505]">
      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 min-h-[600px]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:col-span-12 lg:col-span-8 bg-zinc-900 rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden flex flex-col justify-center border border-zinc-800"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-[120px] -mr-20 -mt-20"></div>
            <div className="relative z-10">
              <span className="text-orange-500 text-xs font-bold uppercase tracking-[0.3em] mb-4 block">System Update v.4.0</span>
              <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8 uppercase text-white">
                EVOLVE YOUR <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">
                  INTERFACE.
                </span>
              </h1>
              <p className="text-zinc-400 max-w-md text-lg mb-10 leading-relaxed font-medium">
                Premium computing gear designed for the next generation of builders, hackers, and creators.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/items"
                  className="px-10 py-5 bg-orange-500 text-black font-black uppercase text-xs tracking-widest rounded-2xl hover:bg-orange-400 transition-all shadow-xl shadow-orange-500/20 active:scale-95"
                >
                  Explore Catalog
                </Link>
                <Link
                  to="/items"
                  className="px-10 py-5 bg-transparent border border-zinc-700 text-white font-black uppercase text-xs tracking-widest rounded-2xl hover:bg-zinc-800 transition-all active:scale-95 text-center"
                >
                  View Data
                </Link>
              </div>
            </div>
            <div className="absolute bottom-4 right-8 text-[12rem] font-black text-white/[0.02] pointer-events-none select-none uppercase">GEAR</div>
          </motion.div>

          {/* Featured Side Info / Small feature column */}
          <div className="md:col-span-12 lg:col-span-4 flex flex-col gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="flex-1 bg-zinc-900 border border-zinc-800 rounded-[2rem] p-8 flex flex-col justify-between group hover:border-orange-500/50 transition-all"
              >
                <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-6 border border-zinc-700/50`}>
                  <feature.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-xl mb-2 uppercase tracking-tight text-white">{feature.title}</h3>
                  <p className="text-zinc-500 text-sm leading-snug">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Banner - High Contrast Orange */}
      <section className="px-6 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-orange-500 to-amber-600 rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-orange-500/10">
            <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
              <div className="text-black font-black text-4xl italic tracking-tighter leading-none">HOT DROP</div>
              <div className="hidden md:block h-12 w-[1px] bg-black/10"></div>
              <div>
                <div className="text-black font-bold uppercase text-[10px] tracking-widest opacity-60 mb-1">Weekly Featured Tech</div>
                <div className="text-black text-2xl font-black tracking-tight">Neural Link v4 — Cyber Edition</div>
              </div>
            </div>
            <div className="flex items-center gap-10">
              <div className="text-right hidden sm:block">
                <div className="text-black/50 text-[10px] font-bold line-through tracking-widest uppercase mb-1">MSRP $1,200.00</div>
                <div className="text-black text-4xl font-black tracking-tighter leading-none">$899.00</div>
              </div>
              <Link 
                to="/items/2" 
                className="bg-black text-white px-10 py-4 rounded-xl font-black uppercase text-xs tracking-widest hover:scale-105 transition-transform active:scale-95 shadow-lg"
              >
                Connect Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - More Professional & Compact */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-orange-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Feedback Loop</span>
            <h3 className="text-4xl font-black text-white tracking-tighter uppercase">Verified Operators</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div key={t.name} className="bg-zinc-900/50 border border-zinc-800 rounded-[2rem] p-8 flex flex-col gap-6">
                <div className="flex gap-1 text-orange-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3 h-3 ${i < t.rating ? "fill-current" : "text-zinc-800"}`} />
                  ))}
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed italic">"{t.text}"</p>
                <div className="flex items-center gap-4 mt-auto">
                   <div className="w-10 h-10 bg-zinc-800 rounded-full border border-zinc-700"></div>
                   <div>
                    <h5 className="font-black text-xs uppercase tracking-widest text-white">{t.name}</h5>
                    <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mt-1">{t.role}</p>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter - Integrated & Dark */}
      <section className="py-24 px-6 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="bg-zinc-900 border border-zinc-800 rounded-[3rem] p-10 md:p-20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="relative z-10 max-w-lg text-center md:text-left">
              <h4 className="font-black text-4xl mb-4 tracking-tighter uppercase text-white">Stay in the Loop</h4>
              <p className="text-zinc-500 text-lg leading-relaxed font-medium">
                Join 24,000+ early adopters. Receive tactical updates and exclusive hardware drop alerts.
              </p>
            </div>
            
            <div className="w-full max-w-md relative z-10">
               <div className="relative group">
                  <input
                    type="email"
                    placeholder="ENTER PROTOCOL EMAIL"
                    className="w-full bg-zinc-800 border-2 border-zinc-700 rounded-2xl px-6 py-5 text-xs font-black uppercase tracking-widest text-white placeholder:text-zinc-600 focus:outline-none focus:border-orange-500 transition-all"
                  />
                  <button className="absolute right-2 top-2 bottom-2 aspect-square bg-orange-500 rounded-xl flex items-center justify-center hover:bg-orange-400 transition-all hover:scale-105 active:scale-95 shadow-lg group-focus-within:rotate-3">
                    <ArrowRight className="w-5 h-5 text-black" />
                  </button>
               </div>
               <p className="text-[10px] text-zinc-600 mt-4 font-bold uppercase tracking-widest text-center md:text-left">
                 Encryption standard v.2.4 active. Zero spam tolerance.
               </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
