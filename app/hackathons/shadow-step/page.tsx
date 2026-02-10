"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { Zap, Bluetooth, Shield, Smartphone, X, Trophy, Activity, MapPin, Battery, ArrowLeft, Users } from "lucide-react";

// --- FLOATING SHOE COMPONENT ---
const FloatingShoe = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-10 w-48 h-12 bg-black/50 blur-xl rounded-[100%]"
      />
      <motion.img
        src="/shoe.svg"
        alt="Shadow Step Shoe"
        className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] object-contain drop-shadow-2xl z-10"
        animate={{ y: [0, -30, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

export default function ShadowStepDetail() {
  const { scrollYProgress } = useScroll();
  const shoeX = useTransform(scrollYProgress, [0, 0.2], [0, 200]);
  const shoeOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const appImages = Array.from({ length: 12 }, (_, i) => `/sds${i + 1}.jpg`);
  const eventImages = Array.from({ length: 4 }, (_, i) => `/event${i + 1}.jpg`);

  return (
    <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden selection:bg-blue-500/30">
      
      {/* 1. GLOBAL NAVBAR (Projects Added) */}
      <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-8 h-20 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold tracking-tighter uppercase">
            Haarish <span className="text-blue-500">Portfolio</span>
          </Link>
          <div className="hidden md:flex gap-8 items-center text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/projects" className="hover:text-white transition-colors">Projects</Link>
            <Link href="/hackathons" className="text-white transition-colors">Hackathons</Link>
            <Link href="/courses" className="hover:text-white transition-colors">Courses</Link>
            <Link href="/workshops" className="hover:text-white transition-colors">Workshops</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center px-8 md:px-24 pt-32 overflow-hidden">
        <Link href="/hackathons" className="absolute top-28 left-8 flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest z-30">
            <ArrowLeft size={16} /> Back to Archive
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full max-w-7xl mx-auto items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} className="z-20">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 leading-none text-white">
              SHADOW<br/>STEP.
            </h1>
            <p className="text-xl text-slate-400 max-w-lg leading-relaxed mb-10 border-l-4 border-blue-600 pl-6">
              An intelligent wearable system protecting users in low-light environments through anomaly detection.
            </p>
            <div className="flex gap-4">
                 <span className="px-4 py-2 border border-zinc-700 rounded-full text-xs font-bold uppercase tracking-widest text-zinc-400">Kotlin</span>
                 <span className="px-4 py-2 border border-zinc-700 rounded-full text-xs font-bold uppercase tracking-widest text-zinc-400">IoT</span>
            </div>
          </motion.div>
          <motion.div style={{ opacity: shoeOpacity, x: shoeX }} className="hidden lg:flex h-[600px] items-center justify-center pointer-events-none">
            <FloatingShoe />
          </motion.div>
        </div>
      </section>

      {/* --- OVERVIEW --- */}
      <section className="py-24 bg-zinc-900/20 border-y border-zinc-800">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-bold mb-12">System Overview</h2>
          <div className="grid md:grid-cols-2 gap-12 text-left">
            <div className="p-10 bg-black border border-zinc-800 rounded-[2.5rem]">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3"><Zap className="text-yellow-500"/> Smart Shoe</h3>
                <p className="text-zinc-400 leading-relaxed mb-6">
                    Equipped with pressure sensors and gyroscopes to detect abnormal gait patterns. 
                    If a fall or struggle is detected, it triggers the emergency protocol.
                </p>
                <ul className="space-y-2 text-sm text-zinc-500 font-mono">
                    <li>• Rear Safety LEDs</li>
                    <li>• Piezo Pressure Sensors</li>
                    <li>• Bluetooth 5.0 Module</li>
                </ul>
            </div>
            <div className="p-10 bg-black border border-zinc-800 rounded-[2.5rem]">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3"><Smartphone className="text-blue-500"/> Mobile App</h3>
                <p className="text-zinc-400 leading-relaxed mb-6">
                    Acts as the brain of the system. It processes sensor data, manages user authentication via OTP, 
                    and broadcasts live GPS location to guardians during emergencies.
                </p>
                <ul className="space-y-2 text-sm text-zinc-500 font-mono">
                    <li>• OTP Authentication</li>
                    <li>• Live Location Tracking</li>
                    <li>• Accessibility First UI</li>
                </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- KEY FEATURES --- */}
      <section className="py-32 px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 tracking-tighter">Key Features</h2>
        <div className="grid md:grid-cols-3 gap-6">
            {[
                { icon: Shield, title: "Fall Detection", desc: "Instantly recognizes sudden drops using gyroscope data." },
                { icon: MapPin, title: "Live GPS", desc: "Sends precise coordinates to emergency contacts." },
                { icon: Battery, title: "Power Efficient", desc: "Optimized for long-term usage with deep sleep modes." },
                { icon: Activity, title: "Gait Analysis", desc: "Monitors walking patterns for health and safety insights." },
                { icon: Bluetooth, title: "Auto-Pairing", desc: "Seamless connection the moment you put on the shoe." },
                { icon: Smartphone, title: "SOS Trigger", desc: "Manual or automatic panic alerts sent in seconds." }
            ].map((f, i) => (
                <div key={i} className="p-8 bg-zinc-900/30 border border-zinc-800 rounded-3xl hover:border-blue-500/50 transition-colors">
                    <f.icon className="text-blue-500 mb-4" size={28} />
                    <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
            ))}
        </div>
      </section>

      {/* --- TIMELINE --- */}
      <section className="py-24 bg-black border-t border-zinc-900 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-8">
            <h2 className="text-blue-500 font-mono text-xs uppercase tracking-widest mb-16">Development Journey</h2>
            <div className="relative flex items-start justify-between min-w-[800px] pb-10">
                <div className="absolute top-[5px] left-0 w-full h-[2px] bg-zinc-800" />
                {["Ideation", "Prototyping", "App Development", "Hardware Sync", "Hackathon Win"].map((step, i) => (
                    <div key={i} className="relative flex flex-col items-center text-center w-40 z-10 group">
                        <div className="w-3 h-3 bg-black border-2 border-blue-500 rounded-full mb-6 group-hover:bg-blue-500 group-hover:scale-125 transition-all shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                        <h3 className="text-lg font-bold text-white mb-2">{step}</h3>
                        <span className="text-xs text-zinc-600 font-mono">Phase 0{i+1}</span>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* --- APP GALLERY --- */}
      <section className="py-32 border-t border-zinc-900 overflow-hidden">
        <h2 className="text-4xl font-bold mb-12 max-w-7xl mx-auto px-8 flex items-center gap-4">
            <Smartphone className="text-blue-500"/> App Interface
        </h2>
        <div className="relative w-full overflow-hidden">
             <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-black to-transparent z-10" />
             <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-black to-transparent z-10" />
             <motion.div 
                className="flex gap-8 w-max"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
             >
                 {[...appImages, ...appImages].map((img, i) => (
                    <div 
                        key={i} 
                        onClick={() => setSelectedImage(img)}
                        className="w-64 h-[450px] bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden cursor-pointer relative shrink-0 hover:border-blue-500 transition-colors"
                    >
                        <img src={img} alt={`App Screen`} className="w-full h-full object-cover opacity-90 hover:opacity-100" />
                    </div>
                 ))}
             </motion.div>
        </div>
      </section>

      {/* --- CERTIFICATE & EVENTS --- */}
      <section className="py-32 bg-zinc-900/20 px-8">
        <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 flex items-center gap-4">
                <Zap className="text-yellow-500"/> Hackathon Moments
            </h2>
            <div className="grid md:grid-cols-4 gap-6 mb-24">
                {eventImages.map((img, i) => (
                    <motion.div 
                        key={i} 
                        whileHover={{ y: -5 }}
                        onClick={() => setSelectedImage(img)}
                        className="aspect-square bg-black rounded-3xl border border-zinc-800 overflow-hidden cursor-pointer"
                    >
                         <img src={img} alt={`Event ${i}`} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                    </motion.div>
                ))}
            </div>

            <div className="max-w-3xl mx-auto bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-[2rem] p-1">
                <div className="bg-black rounded-[1.9rem] p-8 text-center">
                    <Trophy className="mx-auto text-yellow-400 mb-4" size={32} />
                    <h2 className="text-2xl font-bold mb-6">Certificate of Excellence</h2>
                    
                    <motion.div 
                        whileHover={{ scale: 1.01 }}
                        onClick={() => setSelectedImage("/certificate.jpg")}
                        className="relative w-full aspect-video bg-zinc-900 rounded-xl border-2 border-zinc-800 cursor-pointer overflow-hidden shadow-2xl mx-auto"
                    >
                        <img src="/certificate.jpg" alt="Certificate" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                            <span className="text-white font-bold uppercase tracking-widest border border-white px-4 py-2 rounded-full text-xs">View</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
      </section>

      {/* --- THE TEAM --- */}
      <section className="py-32 px-8 max-w-7xl mx-auto border-t border-zinc-900">
        <h2 className="text-4xl font-bold mb-16 flex items-center gap-4">
            <Users className="text-blue-500"/> The Team
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-zinc-900/20 border border-zinc-800 rounded-3xl hover:border-blue-500/30 transition-colors group">
                <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-500 font-bold mb-6 group-hover:bg-blue-500 group-hover:text-white transition-colors">H</div>
                <h3 className="text-xl font-bold text-white mb-2">Haarish Pranouv</h3>
                <p className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-4">Lead Developer</p>
                <p className="text-zinc-500 text-sm leading-relaxed">
                    Built the Mobile App authentication, BLE integration, and SOS logic.
                </p>
            </div>
            <div className="p-8 bg-zinc-900/20 border border-zinc-800 rounded-3xl hover:border-blue-500/30 transition-colors group">
                <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-500 font-bold mb-6 group-hover:bg-purple-500 group-hover:text-white transition-colors">T2</div>
                <h3 className="text-xl font-bold text-white mb-2">Teammate 2</h3>
                <p className="text-xs font-bold text-purple-500 uppercase tracking-widest mb-4">Research</p>
                <p className="text-zinc-500 text-sm leading-relaxed">
                    Conducted market analysis and sensor selection research.
                </p>
            </div>
            <div className="p-8 bg-zinc-900/20 border border-zinc-800 rounded-3xl hover:border-blue-500/30 transition-colors group">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 font-bold mb-6 group-hover:bg-green-500 group-hover:text-white transition-colors">T3</div>
                <h3 className="text-xl font-bold text-white mb-2">Teammate 3</h3>
                <p className="text-xs font-bold text-green-500 uppercase tracking-widest mb-4">Presentation</p>
                <p className="text-zinc-500 text-sm leading-relaxed">
                    Designed the pitch deck and handled the final presentation.
                </p>
            </div>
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