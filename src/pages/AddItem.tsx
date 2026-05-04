import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { PlusCircle, Image as ImageIcon, Tag, DollarSign, Type, FileText } from "lucide-react";
import { motion } from "motion/react";

export default function AddItem() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    shortDescription: "",
    fullDescription: "",
    price: "",
    category: "Laptop",
    image: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API delay
    setTimeout(() => {
      console.log("Newly Added Item:", formData);
      toast.success("Item added successfully to catalog!");
      // Reset form
      setFormData({
        title: "",
        shortDescription: "",
        fullDescription: "",
        price: "",
        category: "Laptop",
        image: ""
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-[#050505] py-16 px-6">
      <div className="max-w-3xl mx-auto px-4">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="bg-zinc-900 rounded-[2.5rem] shadow-2xl border border-zinc-800 overflow-hidden"
        >
          <div className="bg-zinc-800 px-10 py-12 text-white relative border-b border-zinc-700">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            <div className="relative z-10 flex items-center space-x-6">
              <div className="p-4 bg-zinc-900 border border-zinc-700 rounded-2xl text-orange-500">
                <PlusCircle className="w-10 h-10" />
              </div>
              <div>
                 <span className="text-orange-500 text-[10px] font-black uppercase tracking-[0.4em] mb-1 block">Inventory Protocol</span>
                 <h1 className="text-3xl font-black tracking-tighter uppercase leading-none">Expand the Core</h1>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-10 space-y-8">
            {/* Title & Category */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-3 ml-1">
                  <Type className="w-3 h-3 mr-2" /> Asset Designation
                </label>
                <input
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full bg-zinc-800 border-2 border-zinc-800 rounded-2xl px-6 py-4 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-orange-500 transition-all placeholder:text-zinc-700"
                  placeholder="E.G. QUANTUM X1"
                />
              </div>
              <div>
                <label className="flex items-center text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-3 ml-1">
                   <Tag className="w-3 h-3 mr-2" /> Category Sector
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full bg-zinc-800 border-2 border-zinc-800 rounded-2xl px-6 py-4 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-orange-500 transition-all appearance-none cursor-pointer"
                >
                  <option value="Laptop">LAPTOP</option>
                  <option value="Phone">PHONE</option>
                  <option value="Audio">AUDIO</option>
                  <option value="Computer">COMPUTER</option>
                  <option value="Accessories">ACCESSORIES</option>
                  <option value="Gadgets">GADGETS</option>
                </select>
              </div>
            </div>

            {/* Price & Image */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-3 ml-1">
                  <DollarSign className="w-3 h-3 mr-2" /> Credit Value
                </label>
                <input
                  name="price"
                  type="number"
                  required
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full bg-zinc-800 border-2 border-zinc-800 rounded-2xl px-6 py-4 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-orange-500 transition-all placeholder:text-zinc-700"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="flex items-center text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-3 ml-1">
                  <ImageIcon className="w-3 h-3 mr-2" /> Visual Log URL
                </label>
                <input
                  name="image"
                  required
                  value={formData.image}
                  onChange={handleChange}
                  className="w-full bg-zinc-800 border-2 border-zinc-800 rounded-2xl px-6 py-4 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-orange-500 transition-all placeholder:text-zinc-700"
                  placeholder="HTTPS://IMAGE.URL"
                />
              </div>
            </div>

            {/* Descriptions */}
            <div className="space-y-6">
              <div>
                <label className="flex items-center text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-3 ml-1">
                  <FileText className="w-3 h-3 mr-2" /> Short Summary
                </label>
                <input
                  name="shortDescription"
                  required
                  value={formData.shortDescription}
                  onChange={handleChange}
                  className="w-full bg-zinc-800 border-2 border-zinc-800 rounded-2xl px-6 py-4 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-orange-500 transition-all placeholder:text-zinc-700"
                  placeholder="PIT-STOP PITCH..."
                />
              </div>
              <div>
                <label className="flex items-center text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-3 ml-1">
                  <FileText className="w-3 h-3 mr-2" /> Comprehensive Data
                </label>
                <textarea
                  name="fullDescription"
                  required
                  rows={4}
                  value={formData.fullDescription}
                  onChange={handleChange}
                  className="w-full bg-zinc-800 border-2 border-zinc-800 rounded-2xl px-6 py-4 text-xs font-black uppercase tracking-widest text-white focus:outline-none focus:border-orange-500 transition-all placeholder:text-zinc-700 resize-none"
                  placeholder="DETAILED HARDWARE SPECIFICATIONS..."
                />
              </div>
            </div>

            <div className="pt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-orange-500 text-black rounded-2xl py-5 font-black text-xs uppercase tracking-[0.3em] hover:bg-orange-400 transition-all shadow-xl shadow-orange-500/10 disabled:opacity-50 active:scale-95"
              >
                {isSubmitting ? "Uploading..." : "Execute Deployment"}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
