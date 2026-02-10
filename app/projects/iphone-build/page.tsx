"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Smartphone, Wrench, DollarSign, FileText, Cpu, Battery, Layers, X, Download, ExternalLink } from "lucide-react";

export default function IphoneBuildPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // 1. BUILD IMAGES (mb1.jpeg to mb6.jpeg)
  const buildImages = Array.from({ length: 6 }, (_, i) => `/mobile/mb${i + 1}.jpeg`);
  
  // 2. BILL DATA (Updated based on your request)
  const bills = [
    { 
      id: 1, 
      title: "Logic Board & Face ID", 
      desc: "Core motherboard (12 Pro Max) with Face ID module and earpiece.",
      img: "/mobile/bill1.jpeg", 
      pdf: "/mobile/bill1.pdf" 
    },
    { 
      id: 2, 
      title: "Camera Modules", 
      desc: "Front and Rear camera sensors with flex cables.",
      img: "/mobile/bill2.jpeg", 
      pdf: "/mobile/bill2.pdf" 
    },
    { 
      id: 3, 
      title: "Battery & Chassis", 
      desc: "High capacity battery unit and back housing shell.",
      img: "/mobile/bill3.jpeg", 
      pdf: "/mobile/bill3.pdf" 
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden selection:bg-zinc-500/30">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-8 h-20 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold tracking-tighter uppercase">
            Haarish <span className="text-blue-500">Portfolio</span>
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

      {/* HERO SECTION */}
      <section className="relative pt-40 pb-20 px-8 md:px-24 max-w-7xl mx-auto">
        <Link href="/projects" className="flex items-center gap-2 text-zinc-500 hover:text-white mb-12 transition-colors text-xs font-bold uppercase tracking-widest">
            <ArrowLeft size={16} /> Back to Projects
        </Link>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                <div className="inline-flex gap-2 items-center px-4 py-2 border border-zinc-800 rounded-full bg-zinc-900/50 text-zinc-400 text-xs font-bold uppercase tracking-widest mb-8">
                    <Wrench size={14}/> Hardware Engineering
                </div>
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-none">
                    iPhone <br/><span className="text-zinc-500">From Scratch.</span>
                </h1>
                <p className="text-xl text-zinc-400 leading-relaxed border-l-4 border-white pl-6">
                    A comprehensive reverse-engineering project. I sourced individual components to assemble a fully functional iPhone, analyzing the gap between production cost and retail price.
                </p>
            </motion.div>
            
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                transition={{ delay: 0.2 }}
                className="relative h-[500px] w-full bg-zinc-900 rounded-[3rem] overflow-hidden border border-zinc-800"
            >
                {/* Hero Image */}
                <img src="/mobile/mb1.jpeg" alt="iPhone Build" className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </motion.div>
        </div>
      </section>

      {/* TECH SPECS GRID */}
      <section className="py-20 border-y border-zinc-900 bg-zinc-900/10">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-2">
                <Cpu className="text-zinc-500 mb-2" size={32}/>
                <h3 className="font-bold text-lg">Logic Board</h3>
                <p className="text-sm text-zinc-500">A14 Bionic Integration</p>
            </div>
            <div className="space-y-2">
                <Battery className="text-zinc-500 mb-2" size={32}/>
                <h3 className="font-bold text-lg">Power System</h3>
                <p className="text-sm text-zinc-500">Battery & Wireless Coil</p>
            </div>
            <div className="space-y-2">
                <Layers className="text-zinc-500 mb-2" size={32}/>
                <h3 className="font-bold text-lg">Assembly</h3>
                <p className="text-sm text-zinc-500">Precision Chassis Fit</p>
            </div>
            <div className="space-y-2">
                <DollarSign className="text-zinc-500 mb-2" size={32}/>
                <h3 className="font-bold text-lg">Cost Analysis</h3>
                <p className="text-sm text-zinc-500">Component vs Retail</p>
            </div>
        </div>
      </section>

      {/* BUILD GALLERY (Marquee Style) */}
      <section className="py-32 border-b border-zinc-900 overflow-hidden">
        <h2 className="text-4xl font-bold mb-16 px-8 max-w-7xl mx-auto flex items-center gap-4">
            <Smartphone className="text-zinc-500"/> The Build Process
        </h2>
        
        <div className="relative w-full overflow-hidden">
             {/* Gradients to fade edges */}
             <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-black to-transparent z-10" />
             <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-black to-transparent z-10" />

             {/* Moving Track */}
             <motion.div 
                className="flex gap-8 w-max"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
             >
                 {/* Double array for infinite loop */}
                 {[...buildImages, ...buildImages].map((img, i) => (
                    <div 
                        key={i} 
                        onClick={() => setSelectedImage(img)}
                        className="relative w-72 h-[500px] bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden cursor-pointer shrink-0 hover:border-blue-500 transition-colors group"
                    >
                        <img src={img} alt={`Build Step`} className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700" />
                        
                        {/* Bottom Left Label */}
                        <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black via-black/80 to-transparent">
                            <span className="inline-block px-3 py-1 border border-zinc-700 bg-black/50 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                                Step 0{(i % 6) + 1}
                            </span>
                        </div>
                    </div>
                 ))}
             </motion.div>
        </div>
      </section>

      {/* COST ANALYSIS & BILLS */}
      <section className="py-32 px-8 bg-zinc-900/20">
        <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 flex items-center gap-4">
                <FileText className="text-zinc-500"/> Procurement & Cost
            </h2>
            <p className="text-zinc-400 max-w-2xl mb-16">
                Analyzing the cost of production by sourcing individual parts. Below are the actual invoices for the major components used in this build.
            </p>

            <div className="grid md:grid-cols-3 gap-12">
                {bills.map((bill) => (
                    <div key={bill.id} className="group">
                        {/* Image Preview Container */}
                        <div 
                            className="aspect-[3/4] bg-white rounded-xl overflow-hidden border-4 border-zinc-800 relative cursor-pointer mb-6 shadow-2xl"
                            onClick={() => setSelectedImage(bill.img)}
                        >
                            <img src={bill.img} alt="Bill Invoice" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
                            
                            {/* Hover Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className="bg-black/80 p-3 rounded-full text-white backdrop-blur-sm">
                                    <ExternalLink size={20}/>
                                </div>
                            </div>
                        </div>
                        
                        {/* Details & PDF Link */}
                        <h3 className="text-xl font-bold mb-2 text-white">{bill.title}</h3>
                        <p className="text-zinc-500 text-sm mb-4 leading-relaxed h-10">{bill.desc}</p>
                        
                        <a 
                            href={bill.pdf} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm text-white transition-colors font-bold w-full justify-center"
                        >
                            <Download size={16}/> View Invoice PDF
                        </a>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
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