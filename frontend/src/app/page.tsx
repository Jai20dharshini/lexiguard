"use client";

import { motion } from "framer-motion";
import { Scale, Gavel, FileText, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import SearchBar from "@/components/SearchBar";

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020617] flex flex-col items-center justify-center px-4 relative overflow-hidden selection:bg-legal-gold/30">
      
      {/* --- Premium Background Effects --- */}
      {/* Main radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-indigo-600/10 blur-[150px] rounded-full pointer-events-none" />
      
      {/* Top-left gold accent */}
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-legal-gold/5 blur-[120px] rounded-full pointer-events-none" />
      
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay" />

      {/* --- Hero Content --- */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="text-center z-10 w-full max-w-5xl"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-legal-gold/10 border border-legal-gold/20 text-legal-gold text-xs font-bold tracking-widest uppercase">
            <Sparkles size={14} className="animate-pulse" />
            Empowering Justice with RAG-AI
          </div>
        </motion.div>

        {/* Branding & Heading */}
        <motion.div variants={itemVariants} className="mb-10">
          <h1 className="text-7xl md:text-9xl font-serif text-white mb-6 tracking-tight">
            Lexi<span className="text-transparent bg-clip-text bg-gradient-to-r from-legal-gold via-yellow-200 to-legal-gold">Guard</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-2xl font-light max-w-2xl mx-auto leading-relaxed">
            Instant, citation-backed legal procedural guidance powered by sovereign neural retrieval.
          </p>
        </motion.div>

        {/* Search Bar Wrapper */}
        <motion.div variants={itemVariants} className="flex justify-center mb-20 relative">
           <div className="absolute -inset-4 bg-legal-gold/5 blur-3xl rounded-full opacity-50" />
           <SearchBar />
        </motion.div>

        {/* --- Category Grid --- */}
        <motion.div 
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full"
        >
          {[
            { 
              icon: <Gavel className="w-8 h-8" />, 
              label: "Land & Property", 
              count: "1,200+ Cases", 
              desc: "Encroachments, title deed disputes, and tenant rights."
            },
            { 
              icon: <FileText className="w-8 h-8" />, 
              label: "Family & Marital", 
              count: "850+ Cases", 
              desc: "Procedural help for settlements, custody, and filings."
            },
            { 
              icon: <Scale className="w-8 h-8" />, 
              label: "Civil Litigation", 
              count: "2,100+ Cases", 
              desc: "Contract breaches, consumer rights, and recovery."
            }
          ].map((item, idx) => (
            <motion.div 
              key={idx} 
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className="relative group p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-legal-gold/40 transition-all duration-500"
            >
              <div className="bg-[#0a0c12]/80 backdrop-blur-xl p-8 rounded-[calc(1rem-1px)] h-full flex flex-col items-center border border-white/5 group-hover:bg-[#0a0c12]/40">
                <div className="text-legal-gold bg-legal-gold/10 p-4 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                  {item.icon}
                </div>
                
                <h3 className="text-white text-xl font-bold mb-3 group-hover:text-legal-gold transition-colors italic">
                  {item.label}
                </h3>
                
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  {item.desc}
                </p>

                <div className="mt-auto w-full pt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] text-legal-gold font-bold tracking-[0.2em] uppercase">
                    {item.count}
                  </span>
                  <ArrowRight size={16} className="text-gray-600 group-hover:text-legal-gold group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* --- Footer Trust Metric --- */}
        <motion.div 
          variants={itemVariants}
          className="mt-24 flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-700"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck size={20} className="text-legal-gold" />
            <span className="text-white font-bold tracking-widest text-xs uppercase">Verified Statutes</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck size={20} className="text-legal-gold" />
            <span className="text-white font-bold tracking-widest text-xs uppercase">Encrypted Privacy</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck size={20} className="text-legal-gold" />
            <span className="text-white font-bold tracking-widest text-xs uppercase">24/7 AI Council</span>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}