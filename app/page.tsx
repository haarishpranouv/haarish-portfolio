"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Github, Linkedin, Mail, Cpu, Code, BookOpen } from "lucide-react";

export default function HomePage() {
  return (
    <div className="bg-black text-white min-h-screen font-sans selection:bg-blue-500/30">
      
      {/* 1. NAVBAR (Projects Added) */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-8 h-20 flex justify-between items-center">
          <span className="text-xl font-bold tracking-tighter uppercase">
            Haarish <span className="text-blue-500">Portfolio</span>
          </span>
          
          <div className="hidden md:flex gap-8 items-center text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/projects" className="hover:text-white transition-colors">Projects</Link>
            <Link href="/hackathons" className="hover:text-white transition-colors">Hackathons</Link>
            <Link href="/courses" className="hover:text-white transition-colors">Courses</Link>
            <Link href="/workshops" className="hover:text-white transition-colors">Workshops</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="pt-40 pb-20 px-8 max-w-7xl mx-auto min-h-screen flex flex-col justify-center">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16">
          
          {/* Left Text */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }} 
            animate={{ opacity: 1, x: 0 }} 
            className="flex-1"
          >
            <div className="inline-block px-4 py-2 mb-6 border border-blue-500/30 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-[0.1em]">
              ECE Student | Tech Enthusiast
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1] mb-6">
              Electronics & <br />
              <span className="text-zinc-500">Communication.</span>
            </h1>
            <p className="text-xl text-zinc-300 font-light border-l-4 border-blue-500 pl-6 mb-8 italic">
              "Building practical tech solutions, one project at a time."
            </p>
            
            <div className="flex gap-4">
              <a 
                href="https://github.com/haarishpranouv" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 bg-zinc-900 rounded-full hover:bg-white hover:text-black transition-all"
              >
                <Github size={20}/>
              </a>
              <a 
                href="https://www.linkedin.com/in/haarish-pranouv-8797a3352" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 bg-zinc-900 rounded-full hover:bg-blue-600 hover:text-white transition-all"
              >
                <Linkedin size={20}/>
              </a>
              <a 
                href="mailto:haarishpranouvsm@gmail.com" 
                className="p-3 bg-zinc-900 rounded-full hover:bg-green-600 hover:text-white transition-all"
              >
                <Mail size={20}/>
              </a>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.8 }}
            className="flex-1 relative"
          >
            <div className="relative w-72 h-[26rem] md:w-[22rem] md:h-[30rem] mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-[2rem] blur-2xl opacity-20 animate-pulse" />
              <div className="relative w-full h-full bg-zinc-900 rounded-[2rem] border border-zinc-700 p-3 overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-all duration-500">
                <img 
                  src="/pfp.png" 
                  alt="Haarish Profile" 
                  className="w-full h-full object-cover rounded-[1.5rem] grayscale-0 hover:scale-105 transition-transform duration-500" 
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. ABOUT ME SECTION */}
      <section className="py-24 bg-zinc-900/20 border-y border-zinc-800">
        <div className="max-w-4xl mx-auto px-8">
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <span className="w-8 h-1 bg-blue-500 rounded-full"/> About Me
          </h2>
          
          <div className="space-y-8 text-lg text-zinc-400 leading-relaxed">
            <p>
              I’m an <strong className="text-white">Electronics and Communication Engineering (ECE)</strong> student with a strong interest in technology, software development, and problem-solving. I’m passionate about learning how systems work—from core electronics concepts to modern application development—and turning that knowledge into real-world projects.
            </p>
            <p>
              I enjoy building practical solutions using <strong className="text-white">Android development (Kotlin, Jetpack Compose)</strong> and integrating technologies like Firebase Authentication. Alongside academics, I actively participate in hackathons and hands-on projects, where I focus on clean design, usability, and scalable implementation.
            </p>
            <p>
              I’m a continuous learner with a growth mindset, aiming to strengthen my technical foundation, communication skills, and industry readiness. My long-term goal is to work in a reputed organization where I can contribute meaningfully, learn from real-world challenges, and grow as a technology professional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="p-6 bg-black border border-zinc-800 rounded-2xl">
              <Cpu className="text-blue-500 mb-4" size={28}/>
              <h3 className="text-white font-bold">Electronics</h3>
              <p className="text-sm text-zinc-500 mt-2">Core Concepts & IoT</p>
            </div>
            <div className="p-6 bg-black border border-zinc-800 rounded-2xl">
              <Code className="text-purple-500 mb-4" size={28}/>
              <h3 className="text-white font-bold">Development</h3>
              <p className="text-sm text-zinc-500 mt-2">Kotlin & Jetpack Compose</p>
            </div>
            <div className="p-6 bg-black border border-zinc-800 rounded-2xl">
              <BookOpen className="text-green-500 mb-4" size={28}/>
              <h3 className="text-white font-bold">Learning</h3>
              <p className="text-sm text-zinc-500 mt-2">Continuous Growth</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. NAVIGATION LINKS */}
      <section className="py-32 px-8 max-w-7xl mx-auto">
        <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-10">Explore My Work</h2>
        
        <div className="grid grid-cols-1 gap-4">
          <Link href="/hackathons">
            <div className="group p-12 bg-zinc-900/30 border border-zinc-800 rounded-[2.5rem] flex justify-between items-center hover:bg-zinc-900 transition-all cursor-pointer">
              <div>
                <span className="text-blue-500 text-[10px] font-bold uppercase tracking-widest mb-4 block">Major Projects</span>
                <h2 className="text-4xl font-bold">Hackathons</h2>
                <p className="text-zinc-500 mt-2 text-sm">Featuring Shadow Step & Smart City IoT</p>
              </div>
              <ArrowRight className="text-zinc-700 group-hover:text-white transition-all transform group-hover:translate-x-2" size={40} />
            </div>
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/workshops">
              <div className="group p-10 bg-zinc-900/30 border border-zinc-800 rounded-[2.5rem] flex justify-between items-center hover:bg-zinc-900 transition-all cursor-pointer">
                <div>
                  <h2 className="text-2xl font-bold">Workshops</h2>
                  <p className="text-zinc-600 text-xs mt-1 uppercase tracking-widest">Skill Building</p>
                </div>
                <ArrowRight className="text-zinc-700 group-hover:text-white" size={24} />
              </div>
            </Link>

            <Link href="/courses">
              <div className="group p-10 bg-zinc-900/30 border border-zinc-800 rounded-[2.5rem] flex justify-between items-center hover:bg-zinc-900 transition-all cursor-pointer">
                <div>
                   <h2 className="text-2xl font-bold">Courses</h2>
                   <p className="text-zinc-600 text-xs mt-1 uppercase tracking-widest">Certifications</p>
                </div>
                <ArrowRight className="text-zinc-700 group-hover:text-white" size={24} />
              </div>
            </Link>
          </div>
        </div>
      </section>

      <footer className="py-10 text-center text-zinc-600 text-xs border-t border-white/5">
        © 2026 Haarish Portfolio
      </footer>
    </div>
  );
}