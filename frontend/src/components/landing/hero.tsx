"use client"; 
import { motion } from "framer-motion";
import { Search, Scale, Shield, Gavel, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { itemVariants, glowVariants } from "@/lib/animation";

export default function Hero() {
  const [text, setText] = useState("");
  const fullText = "Analyzing land title deed for encumbrances...";
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) i = 0;
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-4 overflow-hidden">
      {/* Background Mesh/Glow */}
      <motion.div 
        variants={glowVariants} initial="initial" animate="animate"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/10 blur-[120px] rounded-full -z-10" 
      />
      <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20 -z-20" />

      <motion.div 
        initial="hidden" animate="visible" variants={itemVariants}
        className="text-center max-w-4xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/20 bg-gold/5 text-gold text-xs font-medium mb-6">
          <Sparkles size={14} />
          <span>Next-Gen RAG Architecture Enabled</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
          AI-Powered <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-200 to-gold">Legal Intelligence</span> <br /> 
          for Every Citizen
        </h1>
        
        <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
          LexiGuard combines sovereign legal statutes with advanced neural retrieval to provide instant, citation-backed guidance for complex disputes.
        </p>

        {/* Premium Search Bar */}
        <div className="relative max-w-3xl mx-auto group">
          <div className="absolute -inset-1 bg-gradient-to-r from-gold/20 to-indigo-500/20 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative flex items-center bg-navy/80 border border-white/10 backdrop-blur-2xl rounded-2xl p-2 shadow-2xl">
            <Search className="ml-4 text-gray-500" size={24} />
            <input 
              type="text"
              placeholder="Describe your legal concern..."
              className="w-full bg-transparent border-none focus:ring-0 text-white p-4 placeholder:text-gray-600"
            />
            <button className="bg-gold hover:bg-yellow-500 text-black font-bold px-8 py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(251,191,36,0.3)]">
              Analyze Case
            </button>
          </div>
          
          {/* AI Typing Indicator */}
          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gold/60 font-mono">
            <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
            {text}
          </div>
        </div>
      </motion.div>

      {/* Floating Icons */}
      <div className="absolute hidden lg:block inset-0 pointer-events-none">
        <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-1/4 left-1/4 opacity-20"><Scale size={48} className="text-gold" /></motion.div>
        <motion.div animate={{ y: [0, 20, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute bottom-1/4 right-1/4 opacity-20"><Gavel size={48} className="text-gold" /></motion.div>
        <motion.div animate={{ x: [0, 15, 0] }} transition={{ duration: 6, repeat: Infinity }} className="absolute top-1/3 right-1/4 opacity-20"><Shield size={48} className="text-gold" /></motion.div>
      </div>
    </section>
  );
}