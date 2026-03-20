"use client";
import { motion } from "framer-motion";

export default function Timeline({ steps }: { steps: string[] }) {
  return (
    <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-legal-gold/50 before:to-transparent">
      {steps.map((step, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-legal-gold bg-legal-dark text-legal-gold font-bold z-10 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
            {idx + 1}
          </div>
          <div className="w-[calc(100%-4rem)] md:w-[45%] p-4 rounded-lg bg-legal-navy/40 border border-white/5 backdrop-blur-sm shadow-xl">
            <p className="text-white">{step}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}