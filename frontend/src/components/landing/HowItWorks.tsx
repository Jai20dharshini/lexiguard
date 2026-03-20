"use client";
import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Submit Issue", desc: "Describe your situation in plain English." },
  { num: "02", title: "Neural Retrieval", desc: "AI scans millions of legal data points instantly." },
  { num: "03", title: "Expert Roadmap", desc: "Get a structured procedure with citations." }
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-gradient-to-b from-transparent to-indigo-950/20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">From Complexity <br /> to <span className="text-gold">Clarity</span></h2>
            <p className="text-gray-400 mb-8 max-w-md">Our RAG-driven engine bridges the gap between complex legal jargon and actionable steps for citizens.</p>
            <div className="space-y-8">
              {steps.map((s, i) => (
                <div key={i} className="flex gap-6">
                  <span className="text-3xl font-serif text-gold/20 font-bold">{s.num}</span>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-1">{s.title}</h4>
                    <p className="text-gray-400 text-sm">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="md:w-1/2 relative">
             <div className="absolute inset-0 bg-gold/10 blur-[80px] rounded-full" />
             <div className="relative aspect-square rounded-3xl border border-white/10 bg-navy/40 backdrop-blur-3xl p-8 flex items-center justify-center overflow-hidden">
                {/* Visual Representation of RAG */}
                
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}