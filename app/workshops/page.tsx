"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Award, Calendar, CheckCircle, ExternalLink, X, MapPin } from "lucide-react";

export default function WorkshopsPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const workshops = [
    {
      id: 1,
      title: "Embedded Automotive & IoT",
      issuer: "SRM Institute of Science and Technology",
      date: "August 11-12, 2025",
      location: "Kattankulathur, Chennai",
      // Make sure image is in public/workshop/workshop1.jpeg
      image: "/workshop/workshop1.jpeg", 
      learned: [
        "Hands-on experience with embedded systems in automotive applications.",
        "Integrated IoT sensors for real-time vehicle monitoring.",
        "Learned about microcontroller interfacing and communication protocols."
      ],
      color: "border-blue-500"
    }
    // You can add more workshops here easily by copying the block above
  ];

  return (
    <div className="bg-black text-white min-h-screen font-sans selection:bg-blue-500/30">
      
      {/* GLOBAL NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-8 h-20 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold tracking-tighter uppercase">
            Haarish <span className="text-blue-500">Portfolio</span>
          </Link>
          <div className="hidden md:flex gap-8 items-center text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/projects" className="hover:text-white transition-colors">Projects</Link>
            <Link href="/hackathons" className="hover:text-white transition-colors">Hackathons</Link>
            <Link href="/courses" className="hover:text-white transition-colors">Courses</Link>
            <Link href="/workshops" className="text-white transition-colors">Workshops</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </nav>

      {/* HEADER */}
      <div className="pt-32 pb-16 px-8 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 text-zinc-500 hover:text-white mb-12 transition-colors text-xs font-bold uppercase tracking-widest">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
          Workshops <span className="text-zinc-600">&</span> <br/>
          <span className="text-blue-500">Hands-on Training.</span>
        </h1>
        <p className="text-zinc-400 max-w-2xl text-lg">
          Practical skill development through intensive technical sessions and bootcamps.
        </p>
      </div>

      {/* WORKSHOP LIST */}
      <div className="px-8 pb-32 max-w-7xl mx-auto space-y-24">
        {workshops.map((workshop, index) => (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            key={workshop.id} 
            className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
          >
            
            {/* LEFT: Certificate Image */}
            <div 
              className="flex-1 w-full group cursor-pointer"
              onClick={() => setSelectedImage(workshop.image)}
            >
              <div className={`relative rounded-2xl overflow-hidden border-2 ${workshop.color} bg-zinc-900 shadow-[0_0_40px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:scale-[1.02]`}>
                {/* Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-tr ${workshop.color.replace('border', 'from')}/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <img 
                  src={workshop.image} 
                  alt={workshop.title} 
                  className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                />
                
                {/* Overlay Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                    <span className="px-6 py-3 bg-black/80 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-widest border border-white/20 flex items-center gap-2">
                        <ExternalLink size={14}/> View Certificate
                    </span>
                </div>
              </div>
            </div>

            {/* RIGHT: Details */}
            <div className="flex-1 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                 <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${workshop.color} bg-zinc-950 text-white`}>
                    Workshop
                 </span>
                 <span className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                    <Calendar size={12}/> {workshop.date}
                 </span>
                 {workshop.location && (
                   <span className="flex items-center gap-2 text-xs font-mono text-zinc-500 border-l border-zinc-700 pl-3">
                      <MapPin size={12}/> {workshop.location}
                   </span>
                 )}
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold leading-tight">{workshop.title}</h2>
              <p className="text-xl text-zinc-400 font-light border-l-2 border-zinc-700 pl-4">
                Organized by <span className="text-white font-medium">{workshop.issuer}</span>
              </p>

              <div className="bg-zinc-900/30 rounded-2xl p-6 border border-zinc-800">
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4 flex items-center gap-2">
                    <Award size={16}/> Key Takeaways
                </h3>
                <ul className="space-y-3">
                    {workshop.learned.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-zinc-300 text-sm leading-relaxed">
                            <CheckCircle size={16} className={`mt-0.5 shrink-0 ${workshop.color.replace('border-', 'text-')}`} />
                            {item}
                        </li>
                    ))}
                </ul>
              </div>
            </div>

          </motion.div>
        ))}
      </div>

      {/* LIGHTBOX */}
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
                    alt="Certificate Full View" 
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