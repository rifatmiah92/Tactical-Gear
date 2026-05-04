import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-hot-toast";
import { Mail, Lock, UserPlus, Chrome } from "lucide-react";
import { motion } from "motion/react";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return toast.error("Please fill all fields");
    if (password !== confirmPassword) return toast.error("Passwords do not match");
    if (password.length < 6) return toast.error("Password should be at least 6 characters");
    
    setIsSubmitting(true);
    try {
      await register(email, password);
      toast.success("Account created successfully!");
      navigate("/");
    } catch (error: any) {
      toast.error(error.message || "Failed to create account");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      toast.success("Signed in with Google!");
      navigate("/");
    } catch (error: any) {
      toast.error(error.message || "Google sign in failed");
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-[#050505] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-[-10%] right-[-5%] w-64 h-64 bg-orange-500/5 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-zinc-800 rounded-full blur-3xl opacity-50"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="bg-zinc-900 p-10 rounded-[2.5rem] shadow-2xl border border-zinc-800 relative z-10">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-zinc-800 text-orange-500 rounded-2xl mb-6 border border-zinc-700/50">
              <UserPlus className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-black text-white tracking-tighter uppercase">Initialize Unit</h2>
            <p className="text-zinc-500 mt-2 font-bold uppercase text-[10px] tracking-widest">Registering new hardware operator</p>
          </div>

          <form className="space-y-5" onSubmit={handleRegister}>
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-3 ml-1">Protocol Identifier</label>
                <div className="relative group">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-700 group-focus-within:text-orange-500 transition-colors" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zinc-800 border-2 border-zinc-800 rounded-2xl pl-14 pr-6 py-4 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-orange-500 transition-all placeholder:text-zinc-700"
                    placeholder="OPERATOR@NEXUS.TECH"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-3 ml-1">Access Cipher</label>
                  <div className="relative group">
                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-700 group-focus-within:text-orange-500 transition-colors" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-zinc-800 border-2 border-zinc-800 rounded-2xl pl-11 pr-4 py-4 text-[10px] font-black uppercase tracking-widest text-white focus:outline-none focus:border-orange-500 transition-all placeholder:text-zinc-700"
                      placeholder="MIN 6 CHARS"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-3 ml-1">Verify Cipher</label>
                  <div className="relative group">
                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-700 group-focus-within:text-orange-500 transition-colors" />
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-zinc-800 border-2 border-zinc-800 rounded-2xl pl-11 pr-4 py-4 text-[10px] font-black uppercase tracking-widest text-white focus:outline-none focus:border-orange-500 transition-all placeholder:text-zinc-700"
                      placeholder="REPEAT CIPHER"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-orange-500 text-black rounded-2xl py-5 font-black text-xs uppercase tracking-[0.3em] hover:bg-orange-400 transition-all shadow-xl shadow-orange-500/10 disabled:opacity-50 active:scale-95 mt-4"
            >
              {isSubmitting ? "Deploying..." : "Execute Registration"}
            </button>
          </form>

          <div className="mt-8 relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-zinc-800"></div></div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-[0.3em] font-black"><span className="bg-zinc-900 px-4 text-zinc-600">Cross-Sync</span></div>
          </div>

          <div className="mt-8">
            <button
              onClick={handleGoogleLogin}
              className="w-full bg-zinc-800 border-2 border-zinc-800 text-white rounded-2xl py-5 font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center hover:bg-zinc-700 transition-all active:scale-95"
            >
              <Chrome className="w-4 h-4 mr-3 text-orange-500" />
              G-Protocol Auth
            </button>
          </div>

          <p className="mt-10 text-center text-[10px] text-zinc-600 font-black uppercase tracking-widest">
            Existing operator?{" "}
            <Link to="/login" className="text-orange-500 hover:underline underline-offset-4">
              Return to Access Terminal
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
