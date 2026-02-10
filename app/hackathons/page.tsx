"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function HackathonMenu() {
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
            <Link href="/hackathons" className="text-white transition-colors">Hackathons</Link>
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
          Hackathon <span className="text-zinc-500">Archive</span>
        </h1>

        <div className="grid gap-8">
          
          {/* 1. SEASENSE CARD */}
          <Link href="/hackathons/seasense">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="group relative h-96 w-full bg-zinc-900 border border-zinc-800 rounded-[3rem] overflow-hidden cursor-pointer"
            >
              {/* Cyan/Blue Gradient for Water Theme */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-900/40 via-black to-black" />

              <div className="absolute bottom-0 left-0 p-12 z-20 w-full flex justify-between items-end">
                <div>
                  <div className="flex gap-3 mb-4">
                    <span className="px-3 py-1 bg-cyan-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">Finalist</span>
                    {/* UPDATED YEAR TO 2025 */}
                    <span className="px-3 py-1 bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase tracking-widest rounded-full">SIH 2025</span>
                  </div>
                  <h2 className="text-5xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">SeaSense</h2>
                  <p className="text-zinc-400 max-w-lg">AI-powered microfluidic water quality monitoring system.</p>
                </div>
                <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ArrowRight className="text-black" size={24} />
                </div>
              </div>
            </motion.div>
          </Link>

          {/* 2. SHADOW STEP CARD */}
          <Link href="/hackathons/shadow-step">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="group relative h-96 w-full bg-zinc-900 border border-zinc-800 rounded-[3rem] overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/40 via-black to-black" />

              <div className="absolute bottom-0 left-0 p-12 z-20 w-full flex justify-between items-end">
                <div>
                  <div className="flex gap-3 mb-4">
                    <span className="px-3 py-1 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">Winner</span>
                    <span className="px-3 py-1 bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase tracking-widest rounded-full">2025</span>
                  </div>
                  <h2 className="text-5xl font-bold mb-2 group-hover:text-blue-400 transition-colors">Shadow Step</h2>
                  <p className="text-zinc-400 max-w-lg">Smart wearable safety system with anomaly detection.</p>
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