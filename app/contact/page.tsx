"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, Send, Github, Linkedin, ArrowRight } from "lucide-react";

export default function ContactPage() {
  const [formState, setFormState] = useState("idle"); // idle, submitting, success

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    // Simulate network request
    setTimeout(() => {
      setFormState("success");
    }, 1500);
  };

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
            <Link href="/workshops" className="hover:text-white transition-colors">Workshops</Link>
            <Link href="/contact" className="text-white transition-colors">Contact</Link>
          </div>
        </div>
      </nav>

      {/* HEADER */}
      <div className="pt-32 pb-10 px-8 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 text-zinc-500 hover:text-white mb-12 transition-colors text-xs font-bold uppercase tracking-widest">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black tracking-tighter mb-6"
        >
          Let's <span className="text-blue-500">Connect.</span>
        </motion.h1>
        <p className="text-zinc-400 max-w-2xl text-lg">
          Have a project in mind or want to discuss embedded systems? I'm always open to new opportunities and collaborations.
        </p>
      </div>

      {/* CONTENT GRID */}
      <div className="px-8 pb-32 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
        
        {/* LEFT: Contact Info */}
        <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-12"
        >
            {/* Info Cards */}
            <div className="space-y-6">
                <div className="flex items-start gap-6 p-6 bg-zinc-900/30 border border-zinc-800 rounded-2xl">
                    <div className="p-4 bg-blue-500/10 rounded-full text-blue-500">
                        <Mail size={24} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold mb-1">Email Me</h3>
                        <a href="mailto:haarishpranouvsm@gmail.com" className="text-zinc-400 hover:text-white transition-colors">
                            haarishpranouvsm@gmail.com
                        </a>
                    </div>
                </div>

                <div className="flex items-start gap-6 p-6 bg-zinc-900/30 border border-zinc-800 rounded-2xl">
                    <div className="p-4 bg-purple-500/10 rounded-full text-purple-500">
                        <MapPin size={24} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold mb-1">Location</h3>
                        <p className="text-zinc-400">
                            Kattankulathur, Chennai, India
                        </p>
                    </div>
                </div>
            </div>

            {/* Social Links */}
            <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-6">Social Profiles</h3>
                <div className="flex gap-4">
                    <a 
                        href="https://github.com/haarishpranouv" 
                        target="_blank" 
                        className="flex items-center gap-3 px-6 py-4 bg-zinc-900 rounded-xl hover:bg-white hover:text-black transition-all font-bold"
                    >
                        <Github size={20}/> GitHub
                    </a>
                    <a 
                        href="https://www.linkedin.com/in/haarish-pranouv-8797a3352" 
                        target="_blank" 
                        className="flex items-center gap-3 px-6 py-4 bg-zinc-900 rounded-xl hover:bg-blue-600 hover:text-white transition-all font-bold"
                    >
                        <Linkedin size={20}/> LinkedIn
                    </a>
                </div>
            </div>
        </motion.div>

        {/* RIGHT: Contact Form */}
        <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-zinc-900/20 border border-zinc-800 p-8 md:p-12 rounded-[2.5rem]"
        >
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-zinc-500">Your Name</label>
                    <input 
                        type="text" 
                        placeholder="John Doe" 
                        className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                        required 
                    />
                </div>
                
                <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-zinc-500">Your Email</label>
                    <input 
                        type="email" 
                        placeholder="john@example.com" 
                        className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-white focus:outline-none focus:border-blue-500 transition-colors" 
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-zinc-500">Message</label>
                    <textarea 
                        rows={5}
                        placeholder="Hello, I'd like to talk about..." 
                        className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none" 
                        required
                    />
                </div>

                <button 
                    type="submit" 
                    disabled={formState !== "idle"}
                    className={`w-full py-5 rounded-xl font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                        formState === "success" 
                        ? "bg-green-600 text-white" 
                        : "bg-blue-600 hover:bg-blue-500 text-white"
                    }`}
                >
                    {formState === "idle" && <>Send Message <Send size={18}/></>}
                    {formState === "submitting" && "Sending..."}
                    {formState === "success" && "Message Sent!"}
                </button>
            </form>
        </motion.div>

      </div>

      <footer className="py-10 text-center text-zinc-600 text-xs border-t border-white/5">
        © 2026 Haarish Portfolio
      </footer>
    </div>
  );
}