"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Award, Calendar, CheckCircle, ExternalLink, X } from "lucide-react";

export default function CoursesPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const courses = [
    {
      id: 1,
      title: "Crash Course on Python",
      issuer: "Google | Coursera",
      date: "March 23, 2025",
      image: "/course/course1.jpeg", // Make sure image is in public/course/
      learned: [
        "Mastered Python syntax, data structures, and automation scripts.",
        "Learned to solve real-world problems using Python.",
        "Understood object-oriented programming concepts and version control."
      ],
      color: "border-blue-500"
    },
    {
      id: 2,
      title: "Digital Logic Design: A Complete Guide",
      issuer: "Udemy",
      date: "October 13, 2025",
      image: "/course/course2.jpeg",
      learned: [
        "Deep dive into boolean algebra, logic gates, and circuit optimization.",
        "Designed and analyzed combinational and sequential circuits.",
        "Gained a strong foundation in digital electronics and computer architecture."
      ],
      color: "border-purple-500"
    },
    {
      id: 3,
      title: "The Science of Well-Being",
      issuer: "Yale University | Coursera",
      date: "May 10, 2025",
      image: "/course/course3.jpeg",
      learned: [
        "Explored the psychology of happiness and misconceptions about success.",
        "Implemented practical strategies to increase productivity and resilience.",
        "Focused on mental health, building productive habits, and personal growth."
      ],
      color: "border-green-500"
    }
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
            <Link href="/courses" className="text-white transition-colors">Courses</Link>
            <Link href="/workshops" className="hover:text-white transition-colors">Workshops</Link>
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
          Certifications <span className="text-zinc-600">&</span> <br/>
          <span className="text-blue-500">Continuous Learning.</span>
        </h1>
        <p className="text-zinc-400 max-w-2xl text-lg">
          Expanding my technical and personal skillset through recognized coursework.
        </p>
      </div>

      {/* COURSE LIST */}
      <div className="px-8 pb-32 max-w-7xl mx-auto space-y-24">
        {courses.map((course, index) => (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            key={course.id} 
            className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
          >
            
            {/* LEFT: Certificate Image */}
            <div 
              className="flex-1 w-full group cursor-pointer"
              onClick={() => setSelectedImage(course.image)}
            >
              <div className={`relative rounded-2xl overflow-hidden border-2 ${course.color} bg-zinc-900 shadow-[0_0_40px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:scale-[1.02]`}>
                {/* Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-tr ${course.color.replace('border', 'from')}/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <img 
                  src={course.image} 
                  alt={course.title} 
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
              <div className="flex items-center gap-3">
                 <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${course.color} bg-zinc-950 text-white`}>
                    Verified
                 </span>
                 <span className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                    <Calendar size={12}/> {course.date}
                 </span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold leading-tight">{course.title}</h2>
              <p className="text-xl text-zinc-400 font-light border-l-2 border-zinc-700 pl-4">
                Issued by <span className="text-white font-medium">{course.issuer}</span>
              </p>

              <div className="bg-zinc-900/30 rounded-2xl p-6 border border-zinc-800">
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4 flex items-center gap-2">
                    <Award size={16}/> What I Learned
                </h3>
                <ul className="space-y-3">
                    {course.learned.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-zinc-300 text-sm leading-relaxed">
                            <CheckCircle size={16} className={`mt-0.5 shrink-0 ${course.color.replace('border-', 'text-')}`} />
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