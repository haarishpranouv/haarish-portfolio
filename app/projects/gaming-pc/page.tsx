"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Cpu, CircuitBoard, HardDrive, Monitor, Mouse, Keyboard, Box, Power, Zap, X } from "lucide-react";

// --- FLOATING PC COMPONENT ---
const FloatingPC = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Glow Effect */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-10 w-64 h-20 bg-purple-500/20 blur-2xl rounded-[100%]"
      />
      {/* Your PC SVG */}
      <motion.img
        src="/pcbuild/pb.svg" // Make sure this file exists in public/pcbuild/
        alt="Gaming PC SVG"
        className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] object-contain drop-shadow-[0_0_30px_rgba(168,85,247,0.3)] z-10"
        animate={{ y: [0, -20, 0], rotateZ: [0, 2, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

export default function GamingPCDetail() {
  const { scrollYProgress } = useScroll();
  const pcX = useTransform(scrollYProgress, [0, 0.2], [0, 200]);
  const pcOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Image Paths (Inside public/pcbuild/)
  const buildImages = Array.from({ length: 6 }, (_, i) => `/pcbuild/pb${i + 1}.jpeg`);

  // Detailed Specs List
  const specs = [
    { icon: Cpu, title: "CPU", desc: "AMD Ryzen 5 3600" },
    { icon: CircuitBoard, title: "GPU", desc: "NVIDIA RTX 2060" },
    { icon: CircuitBoard, title: "Motherboard", desc: "MSI Gaming Series" },
    { icon: HardDrive, title: "RAM", desc: "16GB DDR4" },
    { icon: HardDrive, title: "Storage", desc: "4TB Total Capacity" },
    { icon: Power, title: "PSU", desc: "Gigabyte 550W" },
    { icon: Box, title: "Case", desc: "Amazon Basics Cabinet" },
    { icon: Monitor, title: "Monitor", desc: "ASUS Gaming Monitor" },
    { icon: Keyboard, title: "Peripherals", desc: "Redragon Mech Keyboard & Mouse" },
  ];

  return (
    <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden selection:bg-purple-500/30">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-8 h-20 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold tracking-tighter uppercase">
            Haarish <span className="text-purple-500">Portfolio</span>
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
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-4 leading-none text-white">
              CUSTOM<br/><span className="text-purple-500">BUILD.</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-lg leading-relaxed mb-10 border-l-4 border-purple-500 pl-6">
              A personal gaming and productivity workstation built from scratch, optimizing for price-to-performance.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
                 <span className="px-4 py-2 border border-zinc-700 rounded-full text-xs font-bold uppercase tracking-widest text-zinc-400">Ryzen 5</span>
                 <span className="px-4 py-2 border border-zinc-700 rounded-full text-xs font-bold uppercase tracking-widest text-zinc-400">RTX 2060</span>
                 <span className="px-4 py-2 border border-zinc-700 rounded-full text-xs font-bold uppercase tracking-widest text-zinc-400">16GB RAM</span>
            </div>
          </motion.div>
          <motion.div style={{ opacity: pcOpacity, x: pcX }} className="hidden lg:flex h-[600px] items-center justify-center pointer-events-none">
            <FloatingPC />
          </motion.div>
        </div>
      </section>

      {/* --- SPECS OVERVIEW --- */}
      <section className="py-24 bg-zinc-900/20 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-bold mb-16 flex items-center gap-4">
            <Zap className="text-purple-500"/> Technical Specifications
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {specs.map((spec, i) => (
                <div key={i} className="p-6 bg-black border border-zinc-800 rounded-3xl hover:border-purple-500/50 transition-colors flex items-center gap-4">
                    <div className="p-3 bg-purple-500/10 text-purple-500 rounded-full">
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

      {/* --- BUILD GALLERY (Automatic Marquee Right to Left) --- */}
      <section className="py-32 border-b border-zinc-900 overflow-hidden">
        <h2 className="text-4xl font-bold mb-16 px-8 max-w-7xl mx-auto flex items-center gap-4">
            <CircuitBoard className="text-purple-500"/> The Setup Gallery
        </h2>
        
        <div className="relative w-full overflow-hidden">
             {/* Gradients to fade edges */}
             <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-black to-transparent z-10" />
             <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-black to-transparent z-10" />

             {/* Moving Track (Right to Left) */}
             <motion.div 
                className="flex gap-8 w-max"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
             >
                 {/* Duplicate images to create infinite loop effect */}
                 {[...buildImages, ...buildImages].map((img, i) => (
                    <div 
                        key={i} 
                        onClick={() => setSelectedImage(img)}
                        className="relative w-72 h-[500px] bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden cursor-pointer shrink-0 hover:border-purple-500 transition-colors group"
                    >
                        <img src={img} alt={`Build Step ${i+1}`} className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700" />
                        
                        {/* Bottom Left Label */}
                        <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black via-black/80 to-transparent">
                            <span className="inline-block px-3 py-1 border border-zinc-700 bg-black/50 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                                View {(i % 6) + 1}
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