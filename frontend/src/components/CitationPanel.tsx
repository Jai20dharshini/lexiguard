"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp, BookOpen } from "lucide-react";

export default function CitationPanel({ citations }: { citations: any[] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mt-8 border border-legal-gold/20 rounded-lg overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-legal-gold/10 text-legal-gold hover:bg-legal-gold/20 transition-all"
      >
        <div className="flex items-center gap-2">
          <BookOpen size={18} />
          <span className="font-bold tracking-widest uppercase text-xs">Verified Legal Citations</span>
        </div>
        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>
      
      {isOpen && (
        <div className="p-4 bg-legal-dark/50 space-y-4">
          {citations.map((cite, i) => (
            <div key={i} className="border-l-2 border-legal-gold pl-4 py-2">
              <h4 className="text-legal-gold font-bold text-sm">{cite.title} - {cite.section}</h4>
              <p className="text-gray-400 text-sm italic mt-1">"{cite.content}"</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}