import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut, LayoutGrid, PackagePlus, ShieldCheck, ShoppingBag, Menu, X, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useCart } from "../context/CartContext";

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const navLinks = [
    { name: "Items", path: "/items", icon: LayoutGrid },
    ...(user ? [
      { name: "Manage", path: "/items/manage", icon: ShieldCheck }
    ] : [])
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 flex flex-col font-sans selection:bg-orange-500 selection:text-black">
      {/* Navigation */}
      <nav className="bg-[#050505]/80 backdrop-blur-md border-b border-zinc-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center font-bold text-black italic text-lg leading-none">T</div>
              <span className="text-xl font-black tracking-tighter uppercase text-white">TechCore</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-[10px] uppercase font-bold tracking-widest transition-colors ${
                    isActive(link.path) ? "text-orange-500" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              
              <Link
                to="/cart"
                className={`relative p-2 rounded-xl transition-all ${
                  isActive("/cart") ? "text-orange-500 bg-orange-500/10" : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-orange-500 text-black text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-[#050505]"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </Link>
              
              {user ? (
                <div className="flex items-center space-x-6 border-l border-zinc-800 pl-8">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 truncate max-w-[150px]">
                    {user.email}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-zinc-500 hover:text-orange-500 hover:bg-zinc-900 rounded-lg transition-all"
                    title="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link
                    to="/login"
                    className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 hover:text-white transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-zinc-100 text-black px-5 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest hover:bg-orange-500 transition-all"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-md text-zinc-400 hover:text-orange-500 hover:bg-zinc-900 outline-none"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-zinc-900 border-t border-zinc-800"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center space-x-3 px-3 py-3 rounded-xl text-xs uppercase font-bold tracking-widest ${
                      isActive(link.path) ? "bg-orange-500/10 text-orange-500" : "text-zinc-400 hover:bg-zinc-800"
                    }`}
                  >
                    <link.icon className="w-4 h-4" />
                    <span>{link.name}</span>
                  </Link>
                ))}
                
                <Link
                  to="/cart"
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-3 rounded-xl text-xs uppercase font-bold tracking-widest ${
                    isActive("/cart") ? "bg-orange-500/10 text-orange-500" : "text-zinc-400 hover:bg-zinc-800"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <ShoppingCart className="w-4 h-4" />
                    <span>Hardware Cart</span>
                  </div>
                  {cartCount > 0 && (
                    <span className="bg-orange-500 text-black text-[10px] p-1.5 min-w-[20px] h-5 rounded-full flex items-center justify-center font-black">
                      {cartCount}
                    </span>
                  )}
                </Link>

                {!user && (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-3 py-3 rounded-xl text-xs uppercase font-bold tracking-widest text-zinc-400 hover:bg-zinc-800"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-3 py-3 rounded-xl text-xs uppercase font-bold tracking-widest bg-orange-500 text-black"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
                {user && (
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-xs uppercase font-bold tracking-widest text-red-500 hover:bg-red-500/10"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#050505] border-t border-zinc-800 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center space-x-2 mb-8">
                <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center font-bold text-black italic">T</div>
                <span className="text-2xl font-black text-white tracking-tighter uppercase">TechCore</span>
              </Link>
              <p className="text-zinc-500 max-w-sm text-base leading-relaxed">
                Premium computing gear designed for the next generation of builders, hackers, and creators.
              </p>
            </div>
            <div>
              <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-zinc-300 mb-8">Navigation</h4>
              <ul className="space-y-4">
                <li><Link to="/items" className="text-zinc-500 hover:text-orange-500 transition-colors text-sm font-medium">Global Index</Link></li>
                <li><Link to="/items?category=Laptop" className="text-zinc-500 hover:text-orange-500 transition-colors text-sm font-medium">Neural Laptops</Link></li>
                <li><Link to="/items?category=Phone" className="text-zinc-500 hover:text-orange-500 transition-colors text-sm font-medium">Secure Communications</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-zinc-300 mb-8">Infrastructure</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-zinc-500 hover:text-orange-500 transition-colors text-sm font-medium">Protocol Center</a></li>
                <li><a href="#" className="text-zinc-500 hover:text-orange-500 transition-colors text-sm font-medium">Privacy Shield</a></li>
                <li><a href="#" className="text-zinc-500 hover:text-orange-500 transition-colors text-sm font-medium">Auth Ledger</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-zinc-900 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest">
              &copy; {new Date().getFullYear()} TECHCORE — NEXUS OPERATIONS
            </p>
            <div className="flex space-x-6">
               <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
               <span className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest">SYSTEM STATUS: OPTIMAL</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
