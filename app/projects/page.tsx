"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function ProjectsMenu() {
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
            <Link href="/projects" className="text-white transition-colors">Projects</Link>
            <Link href="/hackathons" className="hover:text-white transition-colors">Hackathons</Link>
            <Link href="/courses" className="hover:text-white transition-colors">Courses</Link>
            <Link href="/workshops" className="hover:text-white transition-colors">Workshops</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="p-8 md:p-24 pt-32">
        <Link href="/" className="flex items-center gap-2 text-zinc-500 hover:text-white mb-12 transition-colors text-xs font-bold uppercase tracking-widest">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-16 text-white">
          Project <span className="text-zinc-500">Archive</span>
        </h1>

        <div className="grid gap-8">

        {/* 1. WEB HOSTING & DEVELOPMENT CARD */}
        <Link href="/projects/website-build">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="group relative h-96 w-full bg-zinc-900 border border-zinc-800 rounded-[3rem] overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-900/40 via-black to-black" />
              
              {/* Cover Image */}
              <img 
                src="/cover/website.jpeg" 
                alt="Web Hosting & Development" 
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500" 
              />

              <div className="absolute bottom-0 left-0 p-12 z-20 w-full flex justify-between items-end">
                <div>
                  <div className="flex gap-3 mb-4">
                    <span className="px-3 py-1 bg-cyan-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">Client Work</span>
                    <span className="px-3 py-1 bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase tracking-widest rounded-full">Web Dev</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">Web Hosting & Development</h2>
                  <p className="text-zinc-400 max-w-lg">Corporate website design and development using HTML5 & CSS3.</p>
                </div>
                <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ArrowRight className="text-black" size={24} />
                </div>
              </div>
            </motion.div>
          </Link>

          {/* 2. MOBILE SERVER CARD */}
          <Link href="/projects/mobile-server">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="group relative h-96 w-full bg-zinc-900 border border-zinc-800 rounded-[3rem] overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-green-900/40 via-black to-black" />
              
              {/* Cover Image */}
              <img 
                src="/cover/mobileserver.jpeg" 
                alt="Mobile Server" 
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500" 
              />

              <div className="absolute bottom-0 left-0 p-12 z-20 w-full flex justify-between items-end">
                <div>
                  <div className="flex gap-3 mb-4">
                    <span className="px-3 py-1 bg-green-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">Cloud</span>
                    <span className="px-3 py-1 bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase tracking-widest rounded-full">Termux</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-2 group-hover:text-green-400 transition-colors">Mobile Web Server</h2>
                  <p className="text-zinc-400 max-w-lg">Hosting a Python Flask server on an Android device via Cloudflare.</p>
                </div>
                <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ArrowRight className="text-black" size={24} />
                </div>
              </div>
            </motion.div>
          </Link>
          
          {/* 3. GAMING PC BUILD CARD */}
          <Link href="/projects/gaming-pc">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="group relative h-96 w-full bg-zinc-900 border border-zinc-800 rounded-[3rem] overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-900/40 via-black to-black" />
              
              {/* Cover Image */}
              <img 
                src="/cover/pcbuild.jpeg" 
                alt="Gaming PC Setup" 
                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500" 
              />

              <div className="absolute bottom-0 left-0 p-12 z-20 w-full flex justify-between items-end">
                <div>
                  <div className="flex gap-3 mb-4">
                    <span className="px-3 py-1 bg-purple-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">System Build</span>
                    <span className="px-3 py-1 bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase tracking-widest rounded-full">Ryzen + RTX</span>
                  </div>
                  <h2 className="text-5xl font-bold mb-2 group-hover:text-purple-400 transition-colors">Gaming PC Build</h2>
                  <p className="text-zinc-400 max-w-lg">Custom-built high-performance gaming and productivity workstation.</p>
                </div>
                <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ArrowRight className="text-black" size={24} />
                </div>
              </div>
            </motion.div>
          </Link>

          {/* 4. IPHONE BUILD CARD */}
          <Link href="/projects/iphone-build">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="group relative h-96 w-full bg-zinc-900 border border-zinc-800 rounded-[3rem] overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-zinc-700/40 via-black to-black" />
              
              {/* Cover Image */}
              <img 
                src="/cover/mobileassembly.jpeg" 
                alt="iPhone Internals" 
                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500" 
              />

              <div className="absolute bottom-0 left-0 p-12 z-20 w-full flex justify-between items-end">
                <div>
                  <div className="flex gap-3 mb-4">
                    <span className="px-3 py-1 bg-white text-black text-[10px] font-bold uppercase tracking-widest rounded-full">Hardware</span>
                    <span className="px-3 py-1 bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase tracking-widest rounded-full">Cost Analysis</span>
                  </div>
                  <h2 className="text-5xl font-bold mb-2 group-hover:text-zinc-300 transition-colors">iPhone Build</h2>
                  <p className="text-zinc-400 max-w-lg">Assembled from scratch to analyze production costs and component architecture.</p>
                </div>
                <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ArrowRight className="text-black" size={24} />
                </div>
              </div>
            </motion.div>
          </Link>

        </div>
      </div>
    </div>
  );
}