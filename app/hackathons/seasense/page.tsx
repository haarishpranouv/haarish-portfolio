"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { Zap, Microscope, Waves, Smartphone, X, Trophy, Activity, Database, ArrowLeft, Users, Globe, Layers } from "lucide-react";

// --- FLOATING MICROFLUIDIC CHIP COMPONENT ---
const FloatingChip = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-10 w-64 h-20 bg-cyan-500/20 blur-2xl rounded-[100%]"
      />
      <motion.img
        src="/sih/pfp1.svg"
        alt="Microfluidic Chip"
        className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] object-contain drop-shadow-[0_0_30px_rgba(6,182,212,0.3)] z-10"
        animate={{ y: [0, -20, 0], rotateX: [0, 10, 0], rotateZ: [0, 2, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

export default function SeaSenseDetail() {
  const { scrollYProgress } = useScroll();
  const chipX = useTransform(scrollYProgress, [0, 0.2], [0, 200]);
  const chipOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Image Paths (Inside public/sih/)
  const appImages = Array.from({ length: 8 }, (_, i) => `/sih/sih${i + 1}.jpeg`);
  const hardwareImages = ["/sih/sih9.jpeg", "/sih/sih11.jpeg"];
  const eventImages = ["/sih/sihevent1.jpeg", "/sih/sihevent2.jpeg", "/sih/sihevent3.jpeg"];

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
            <Link href="/projects" className="hover:text-white transition-colors">Projects</Link>
            <Link href="/hackathons" className="text-white transition-colors">Hackathons</Link>
            <Link href="/courses" className="hover:text-white transition-colors">Courses</Link>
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
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-4 leading-none text-white">
              SEA<br/><span className="text-cyan-500">SENSE.</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-lg leading-relaxed mb-10 border-l-4 border-cyan-500 pl-6">
              Next-gen water quality monitoring using lensless holographic imaging and microfluidic AI.
            </p>
            <div className="flex gap-4 mb-8">
                 <span className="px-4 py-2 border border-zinc-700 rounded-full text-xs font-bold uppercase tracking-widest text-zinc-400">Microfluidics</span>
                 <span className="px-4 py-2 border border-zinc-700 rounded-full text-xs font-bold uppercase tracking-widest text-zinc-400">Deep Learning</span>
            </div>
            <a href="https://seasense.life" target="_blank" className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-900/20 border border-cyan-500/50 rounded-full text-cyan-400 hover:bg-cyan-500 hover:text-black transition-all font-bold uppercase text-xs tracking-widest">
                <Globe size={16}/> Visit Live Site
            </a>
          </motion.div>
          <motion.div style={{ opacity: chipOpacity, x: chipX }} className="hidden lg:flex h-[600px] items-center justify-center pointer-events-none">
            <FloatingChip />
          </motion.div>
        </div>
      </section>

      {/* --- OVERVIEW --- */}
      <section className="py-24 bg-zinc-900/20 border-y border-zinc-800">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-bold mb-12">The Technology</h2>
          <div className="grid md:grid-cols-2 gap-12 text-left">
            <div className="p-10 bg-black border border-zinc-800 rounded-[2.5rem]">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3"><Microscope className="text-cyan-500"/> Holographic Imaging</h3>
                <p className="text-zinc-400 leading-relaxed mb-6">
                    Instead of standard lenses, we use a <strong className="text-white">Microfluidic Chip</strong> placed on a CMOS sensor illuminated by an LED. 
                    This captures interference patterns (holograms) of microorganisms passing through the channel.
                </p>
                <ul className="space-y-2 text-sm text-zinc-500 font-mono">
                    <li>• Lensless Architecture</li>
                    <li>• CMOS Sensor Integration</li>
                    <li>• Custom CAD Fabrication</li>
                </ul>
            </div>
            <div className="p-10 bg-black border border-zinc-800 rounded-[2.5rem]">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3"><Database className="text-purple-500"/> AI & Processing</h3>
                <p className="text-zinc-400 leading-relaxed mb-6">
                    Captured holograms are processed using <strong className="text-white">Phase Retrieval</strong> to create 3D views and 
                    <strong className="text-white"> Morphological Analysis</strong> to identify species shapes. Unknown samples are cataloged for study.
                </p>
                <ul className="space-y-2 text-sm text-zinc-500 font-mono">
                    <li>• Deep Learning Classification</li>
                    <li>• 3D Phase Reconstruction</li>
                    <li>• Edge Computing</li>
                </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- HARDWARE GALLERY --- */}
      <section className="py-20 px-8 max-w-7xl mx-auto">
        <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-8">Hardware Prototype</h2>
        <div className="grid md:grid-cols-2 gap-6">
             {hardwareImages.map((img, i) => (
                <div key={i} className="aspect-video bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden cursor-pointer" onClick={() => setSelectedImage(img)}>
                    <img src={img} alt="Prototype" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"/>
                </div>
             ))}
        </div>
      </section>

      {/* --- TIMELINE --- */}
      <section className="py-24 bg-black border-t border-zinc-900 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-8">
            <h2 className="text-cyan-500 font-mono text-xs uppercase tracking-widest mb-16">Innovation Process</h2>
            <div className="relative flex items-start justify-between min-w-[800px] pb-10">
                <div className="absolute top-[5px] left-0 w-full h-[2px] bg-zinc-800" />
                {["Problem Statement", "CAD Design", "3D Simulation", "Fabrication", "AI Training", "Deployment"].map((step, i) => (
                    <div key={i} className="relative flex flex-col items-center text-center w-40 z-10 group">
                        <div className="w-3 h-3 bg-black border-2 border-cyan-500 rounded-full mb-6 group-hover:bg-cyan-500 group-hover:scale-125 transition-all shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                        <h3 className="text-lg font-bold text-white mb-2">{step}</h3>
                        <span className="text-xs text-zinc-600 font-mono">Step 0{i+1}</span>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* --- APP GALLERY --- */}
      <section className="py-32 border-t border-zinc-900 overflow-hidden">
        <h2 className="text-4xl font-bold mb-12 max-w-7xl mx-auto px-8 flex items-center gap-4">
            <Smartphone className="text-cyan-500"/> App Dashboard
        </h2>
        <div className="relative w-full overflow-hidden">
             <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-black to-transparent z-10" />
             <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-black to-transparent z-10" />
             <motion.div 
                className="flex gap-8 w-max"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
             >
                 {[...appImages, ...appImages].map((img, i) => (
                    <div 
                        key={i} 
                        onClick={() => setSelectedImage(img)}
                        className="w-64 h-[500px] bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden cursor-pointer relative shrink-0 hover:border-cyan-500 transition-colors"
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
                <Waves className="text-cyan-500"/> Hackathon Moments
            </h2>
            <div className="grid md:grid-cols-3 gap-6 mb-24">
                {eventImages.map((img, i) => (
                    <motion.div 
                        key={i} 
                        whileHover={{ y: -5 }}
                        onClick={() => setSelectedImage(img)}
                        className="aspect-video bg-black rounded-3xl border border-zinc-800 overflow-hidden cursor-pointer"
                    >
                         <img src={img} alt={`Event ${i}`} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                    </motion.div>
                ))}
            </div>

            {/* CERTIFICATE - UPDATED TO BE FULLY VISIBLE */}
            <div className="max-w-3xl mx-auto bg-gradient-to-r from-cyan-900/20 to-blue-900/20 rounded-[2rem] p-1">
                <div className="bg-black rounded-[1.9rem] p-8 text-center">
                    <Trophy className="mx-auto text-yellow-400 mb-4" size={32} />
                    <h2 className="text-2xl font-bold mb-6">Certificate of Participation</h2>
                    
                    <motion.div 
                        whileHover={{ scale: 1.01 }}
                        onClick={() => setSelectedImage("/sih/sihcerificate.jpeg")}
                        // Changed to object-contain and added padding to ensure full visibility
                        className="relative w-full h-[500px] bg-zinc-900 rounded-xl border-2 border-zinc-800 cursor-pointer overflow-hidden shadow-2xl mx-auto flex items-center justify-center"
                    >
                        <img src="/sih/sihcerificate.jpeg" alt="Certificate" className="w-full h-full object-contain p-2" />
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                            <span className="text-white font-bold uppercase tracking-widest border border-white px-4 py-2 rounded-full text-xs">View</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
      </section>

      {/* --- THE TEAM (UPDATED WITH 6 MEMBERS) --- */}
      <section className="py-32 px-8 max-w-7xl mx-auto border-t border-zinc-900">
        <h2 className="text-4xl font-bold mb-16 flex items-center gap-4">
            <Users className="text-cyan-500"/> The Team
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* T1 */}
            <div className="p-8 bg-zinc-900/20 border border-zinc-800 rounded-3xl hover:border-cyan-500/30 transition-colors group">
                <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center text-cyan-500 font-bold mb-6 group-hover:bg-cyan-500 group-hover:text-white transition-colors">H</div>
                <h3 className="text-xl font-bold text-white mb-2">Haarish Pranouv</h3>
                <p className="text-xs font-bold text-cyan-500 uppercase tracking-widest mb-4">Lead Developer</p>
                <p className="text-zinc-500 text-sm leading-relaxed">
                    Developed the React Native dashboard and integrated the deep learning classification model.
                </p>
            </div>
            {/* T2 */}
            <div className="p-8 bg-zinc-900/20 border border-zinc-800 rounded-3xl hover:border-blue-500/30 transition-colors group">
                <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-500 font-bold mb-6 group-hover:bg-blue-500 group-hover:text-white transition-colors">T2</div>
                <h3 className="text-xl font-bold text-white mb-2">Teammate 2</h3>
                <p className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-4">Hardware</p>
                <p className="text-zinc-500 text-sm leading-relaxed">
                    Designed the microfluidic chip CAD and handled 3D fabrication.
                </p>
            </div>
            {/* T3 */}
            <div className="p-8 bg-zinc-900/20 border border-zinc-800 rounded-3xl hover:border-purple-500/30 transition-colors group">
                <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-500 font-bold mb-6 group-hover:bg-purple-500 group-hover:text-white transition-colors">T3</div>
                <h3 className="text-xl font-bold text-white mb-2">Teammate 3</h3>
                <p className="text-xs font-bold text-purple-500 uppercase tracking-widest mb-4">Research</p>
                <p className="text-zinc-500 text-sm leading-relaxed">
                    Conducted biological research on plankton morphology and phase retrieval.
                </p>
            </div>
            {/* T4 (New) */}
            <div className="p-8 bg-zinc-900/20 border border-zinc-800 rounded-3xl hover:border-green-500/30 transition-colors group">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 font-bold mb-6 group-hover:bg-green-500 group-hover:text-white transition-colors">T4</div>
                <h3 className="text-xl font-bold text-white mb-2">Teammate 4</h3>
                <p className="text-xs font-bold text-green-500 uppercase tracking-widest mb-4">3D Simulation</p>
                <p className="text-zinc-500 text-sm leading-relaxed">
                    Created 3D simulations of microfluidic flow to optimize channel design.
                </p>
            </div>
            {/* T5 (New) */}
            <div className="p-8 bg-zinc-900/20 border border-zinc-800 rounded-3xl hover:border-yellow-500/30 transition-colors group">
                <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center text-yellow-500 font-bold mb-6 group-hover:bg-yellow-500 group-hover:text-white transition-colors">T5</div>
                <h3 className="text-xl font-bold text-white mb-2">Teammate 5</h3>
                <p className="text-xs font-bold text-yellow-500 uppercase tracking-widest mb-4">Data Collection</p>
                <p className="text-zinc-500 text-sm leading-relaxed">
                    Collected extensive datasets of microorganisms for model training.
                </p>
            </div>
            {/* T6 (New) */}
            <div className="p-8 bg-zinc-900/20 border border-zinc-800 rounded-3xl hover:border-red-500/30 transition-colors group">
                <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center text-red-500 font-bold mb-6 group-hover:bg-red-500 group-hover:text-white transition-colors">T6</div>
                <h3 className="text-xl font-bold text-white mb-2">Teammate 6</h3>
                <p className="text-xs font-bold text-red-500 uppercase tracking-widest mb-4">Dev & Data Support</p>
                <p className="text-zinc-500 text-sm leading-relaxed">
                    Assisted in dataset curation and developing the project website.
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