"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Code, Layout, Globe, Monitor, Smartphone, Zap, X } from "lucide-react";

// --- FLOATING 'W' COMPONENT (Inline SVG) ---
const FloatingW = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Glow Effect */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-10 w-64 h-20 bg-cyan-500/20 blur-2xl rounded-[100%]"
      />
      {/* Stylized 'W' SVG */}
      <motion.svg
        viewBox="0 0 512 512"
        className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] drop-shadow-[0_0_30px_rgba(6,182,212,0.3)] z-10"
        animate={{ y: [0, -20, 0], rotateZ: [0, 2, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <path 
            d="M 58.1818,0 L 0,512 L 145.4545,512 L 203.6364,218.1818 L 261.8182,512 L 407.2727,512 L 465.4545,218.1818 L 523.6364,512 L 669.0909,512 L 610.9091,0 L 465.4545,0 L 407.2727,293.8182 L 349.0909,0 L 203.6364,0 L 145.4545,293.8182 L 87.2727,0 L 58.1818,0 Z"
            fill="#06b6d4" // Cyan color
        />
      </motion.svg>
    </div>
  );
};

export default function WebsiteBuildDetail() {
  const { scrollYProgress } = useScroll();
  const heroX = useTransform(scrollYProgress, [0, 0.2], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Image Paths (Inside public/website/)
  const webImages = Array.from({ length: 4 }, (_, i) => `/website/wb${i + 1}.jpeg`);

  // Tech Stack & Tools
  const specs = [
    { icon: Code, title: "Core Tech", desc: "HTML5 Structure" },
    { icon: Layout, title: "Styling", desc: "CSS3 Responsive Design" },
    { icon: Monitor, title: "IDE", desc: "VS Code" },
    { icon: Globe, title: "Deployment", desc: "Live Web Server" },
    { icon: Smartphone, title: "Responsive", desc: "Mobile-First Approach" },
    { icon: Zap, title: "Performance", desc: "Optimized Assets" },
  ];

  return (
    <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden selection:bg-cyan-500/30">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-8 h-20 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold tracking-tighter uppercase">
            Haarish <span className="text-cyan-500">Portfolio</span>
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
              CORPORATE<br/><span className="text-cyan-500">WEBSITE.</span>
            </h1>
            <h2 className="text-2xl mb-6 text-zinc-300">For Hari Krishnaa Industries</h2>
            <p className="text-xl text-slate-400 max-w-lg leading-relaxed mb-10 border-l-4 border-cyan-500 pl-6">
              Designed and developed a professional, responsive online presence for an industrial client, focusing on clean UI and accessible information structure.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
                 <span className="px-4 py-2 border border-zinc-700 rounded-full text-xs font-bold uppercase tracking-widest text-zinc-400">HTML5</span>
                 <span className="px-4 py-2 border border-zinc-700 rounded-full text-xs font-bold uppercase tracking-widest text-zinc-400">CSS3</span>
                 <span className="px-4 py-2 border border-zinc-700 rounded-full text-xs font-bold uppercase tracking-widest text-cyan-400 border-cyan-500/50">VS Code</span>
            </div>
          </motion.div>
          <motion.div style={{ opacity: heroOpacity, x: heroX }} className="hidden lg:flex h-[600px] items-center justify-center pointer-events-none">
            <FloatingW />
          </motion.div>
        </div>
      </section>

      {/* --- TECH STACK OVERVIEW --- */}
      <section className="py-24 bg-zinc-900/20 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-bold mb-16 flex items-center gap-4">
            <Code className="text-cyan-500"/> Development Stack
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {specs.map((spec, i) => (
                <div key={i} className="p-6 bg-black border border-zinc-800 rounded-3xl hover:border-cyan-500/50 transition-colors flex items-center gap-4">
                    <div className="p-3 bg-cyan-500/10 text-cyan-500 rounded-full">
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

      {/* --- WEBSITE GALLERY (Automatic Marquee Right to Left) --- */}
      <section className="py-32 border-b border-zinc-900 overflow-hidden">
        <h2 className="text-4xl font-bold mb-16 px-8 max-w-7xl mx-auto flex items-center gap-4">
            <Layout className="text-cyan-500"/> UI Design Gallery
        </h2>
        
        <div className="relative w-full overflow-hidden">
             {/* Gradients to fade edges */}
             <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-black to-transparent z-10" />
             <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-black to-transparent z-10" />

             {/* Moving Track (Right to Left) */}
             <motion.div 
                className="flex gap-8 w-max"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
             >
                 {/* Duplicate images to create infinite loop effect */}
                 {[...webImages, ...webImages, ...webImages].map((img, i) => (
                    <div 
                        key={i} 
                        onClick={() => setSelectedImage(img)}
                        className="relative w-[400px] h-[250px] bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden cursor-pointer shrink-0 hover:border-cyan-500 transition-colors group"
                    >
                        <img src={img} alt={`Website Screenshot ${i+1}`} className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700" />
                        
                        {/* Bottom Label */}
                        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black via-black/80 to-transparent">
                            <span className="inline-block px-3 py-1 border border-zinc-700 bg-black/50 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                                View Screen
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