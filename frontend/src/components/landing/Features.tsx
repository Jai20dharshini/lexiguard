"use client";
import { motion } from "framer-motion";
import { Database, Search, FileText, BrainCircuit } from "lucide-react";
import { containerVariants, itemVariants, hoverScale } from "@/lib/animation";

const capabilities = [
  {
    icon: <Search className="text-indigo-400" />,
    title: "Semantic Search",
    desc: "Goes beyond keywords to understand the legal intent behind your natural language queries."
  },
  {
    icon: <Database className="text-gold" />,
    title: "RAG Pipeline",
    desc: "Retrieval-Augmented Generation ensures every response is anchored in real, verified legal statutes."
  },
  {
    icon: <FileText className="text-emerald-400" />,
    title: "Citation Extraction",
    desc: "Every claim is backed by specific Sections, Acts, and Case Laws with direct source links."
  },
  {
    icon: <BrainCircuit className="text-purple-400" />,
    title: "Legal Reasoning",
    desc: "Multi-step logical deduction to explain the 'Why' behind procedural requirements."
  }
];

export default function Features() {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-gold text-sm font-bold tracking-[0.2em] uppercase mb-4">Core Intelligence</h2>
        <h3 className="text-4xl md:text-5xl font-serif text-white">The LexiGuard Advantage</h3>
      </div>

      <motion.div 
        variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {capabilities.map((cap, i) => (
          <motion.div 
            key={i} variants={itemVariants} {...hoverScale}
            className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-gold/30 transition-colors group"
          >
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-gold/10 transition-colors">
              {cap.icon}
            </div>
            <h4 className="text-xl font-bold text-white mb-3">{cap.title}</h4>
            <p className="text-gray-400 text-sm leading-relaxed">{cap.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}