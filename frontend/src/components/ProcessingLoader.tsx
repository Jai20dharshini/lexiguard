"use client";
import { motion } from "framer-motion";

export default function ProcessingLoader() {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-20">
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          className="w-24 h-24 border-t-4 border-b-4 border-legal-gold rounded-full"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 bg-legal-gold/20 rounded-full animate-pulse" />
        </div>
      </div>
      <div className="text-center">
        <h2 className="text-2xl font-serif text-legal-gold animate-pulse">LexiGuard AI Analysis in Progress</h2>
        <p className="text-gray-400 mt-2">Consulting legal statutes and case laws...</p>
      </div>
    </div>
  );
}