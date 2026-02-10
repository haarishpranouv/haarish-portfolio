"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Server, Smartphone, Globe, Code, Shield, Terminal, X, Wifi } from "lucide-react";

// --- FLOATING SERVER ICON ---
const FloatingServer = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Green Glow for "Online" Status */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-10 w-64 h-20 bg-green-500/20 blur-2xl rounded-[100%]"
      />
      {/* Server Icon SVG */}
      <motion.div
        className="relative z-10"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Smartphone size={300} className="text-zinc-800 drop-shadow-2xl" strokeWidth={1} />
        <div className="absolute inset-0 flex items-center justify-center">
            <Terminal size={120} className="text-green-500" />
        </div>
      </motion.div>
    </div>
  );
};

export default function MobileServerDetail() {
  const { scrollYProgress } = useScroll();
  const heroX = useTransform(scrollYProgress, [0, 0.2], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Image Paths (ms1 to ms14)
  const serverImages = Array.from({ length: 14 }, (_, i) => `/mobileserver/ms${i + 1}.jpeg`);

  // Specs & Tech Stack
  const specs = [
    { icon: Smartphone, title: "Hardware", desc: "Samsung Galaxy (64GB ROM)" },
    { icon: Terminal, title: "OS Environment", desc: "Termux (Linux Emulation)" },
    { icon: Code, title: "Backend", desc: "Python Flask Framework" },
    { icon: Globe, title: "Public Access", desc: "Cloudflare Tunnels" },
    { icon: Shield, title: "Security", desc: "SSL/TLS Encryption" },
    { icon: Wifi, title: "Uptime", desc: "24/7 Low Power Mode" },
  ];

  return (
    <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden selection:bg-green-500/30">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-8 h-20 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold tracking-tighter uppercase">
            Haarish <span className="text-green-500">Portfolio</span>
          </Link>
          <div className="hidden md:flex gap-8 items-center text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/projects" className="text-white transition-colors">Projects</Link>
            <Link href="/hackathons" className="hover:text-white transition-colors">Hackathons</Link>
            <Link href="/courses" className="hover:text-white transition-colors">Courses</Link>
            <Link href="/workshops" className="hover:text-white transition-colors">Workshops</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center px-8 md:px-24 pt-32 overflow-hidden">
        <Link href="/projects" className="absolute top-28 left-8 flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest z-30">
            <ArrowLeft size={16} /> Back to Projects
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full max-w-7xl mx-auto items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} className="z-20">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 leading-none text-white">
              MOBILE<br/><span className="text-green-500">SERVER.</span>
            </h1>
            <h2 className="text-2xl mb-6 text-zinc-300">Android-Based Web Hosting</h2>
            <p className="text-xl text-slate-400 max-w-lg leading-relaxed mb-10 border-l-4 border-green-500 pl-6">
              Repurposed an old smartphone into a fully functional, energy-efficient web server running Python Flask, accessible globally via Cloudflare.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
                 <span className="px-4 py-2 border border-zinc-700 rounded-full text-xs font-bold uppercase tracking-widest text-zinc-400">Termux</span>
                 <span className="px-4 py-2 border border-zinc-700 rounded-full text-xs font-bold uppercase tracking-widest text-zinc-400">Python</span>
                 <span className="px-4 py-2 border border-zinc-700 rounded-full text-xs font-bold uppercase tracking-widest text-green-400 border-green-500/50">Linux</span>
            </div>
          </motion.div>
          <motion.div style={{ opacity: heroOpacity, x: heroX }} className="hidden lg:flex h-[600px] items-center justify-center pointer-events-none">
            <FloatingServer />
          </motion.div>
        </div>
      </section>

      {/* --- TECH STACK OVERVIEW --- */}
      <section className="py-24 bg-zinc-900/20 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-bold mb-16 flex items-center gap-4">
            <Server className="text-green-500"/> System Architecture
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {specs.map((spec, i) => (
                <div key={i} className="p-6 bg-black border border-zinc-800 rounded-3xl hover:border-green-500/50 transition-colors flex items-center gap-4">
                    <div className="p-3 bg-green-500/10 text-green-500 rounded-full">
                        <spec.icon size={24} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold">{spec.title}</h3>
                        <p className="text-zinc-400 text-sm">{spec.desc}</p>
                    </div>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TERMINAL GALLERY (Automatic Marquee Right to Left) --- */}
      <section className="py-32 border-b border-zinc-900 overflow-hidden">
        <h2 className="text-4xl font-bold mb-16 px-8 max-w-7xl mx-auto flex items-center gap-4">
            <Terminal className="text-green-500"/> Terminal & Setup
        </h2>
        
        <div className="relative w-full overflow-hidden">
             {/* Gradients */}
             <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-black to-transparent z-10" />
             <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-black to-transparent z-10" />

             {/* Moving Track (Right to Left) */}
             <motion.div 
                className="flex gap-8 w-max"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
             >
                 {/* Duplicate images loop */}
                 {[...serverImages, ...serverImages].map((img, i) => (
                    <div 
                        key={i} 
                        onClick={() => setSelectedImage(img)}
                        className="relative w-[300px] h-[600px] bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden cursor-pointer shrink-0 hover:border-green-500 transition-colors group"
                    >
                        <img src={img} alt={`Server Setup Step`} className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700" />
                        
                        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black via-black/80 to-transparent">
                            <span className="inline-block px-3 py-1 border border-zinc-700 bg-black/50 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                                View Config
                            </span>
                        </div>
                    </div>
                 ))}
             </motion.div>
        </div>
      </section>

      {/* --- LIGHTBOX --- */}
      <AnimatePresence>
        {selectedImage && (
            <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onClick={() => setSelectedImage(null)}
                className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
            >
                <img 
                    src={selectedImage} 
                    className="max-w-full max-h-full rounded-lg shadow-2xl border border-white/10 object-contain" 
                    alt="Full View" 
                />
                <button className="absolute top-8 right-8 text-white/50 hover:text-white">
                    <X size={32} />
                </button>
            </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}