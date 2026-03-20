"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProcessingLoader from "@/components/ProcessingLoader";
import Timeline from "@/components/Timeline";
import CitationPanel from "@/components/CitationPanel";
import { motion } from "framer-motion";
import { FileCheck, ShieldCheck, Users } from "lucide-react";

export default function AnalyzePage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (query) {
      fetch("http://localhost:8000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      })
        .then((res) => res.json())
        .then((json) => {
          setTimeout(() => {
            setData(json);
            setLoading(false);
          }, 2000); // Artificial delay for premium feel
        });
    }
  }, [query]);

  if (loading) return <div className="min-h-screen bg-legal-dark"><ProcessingLoader /></div>;

  return (
    <div className="min-h-screen bg-legal-dark text-white p-8 md:p-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-4xl font-serif">Legal Analysis: <span className="text-legal-gold">"{query}"</span></h1>
          <div className="bg-legal-gold/10 border border-legal-gold text-legal-gold px-4 py-1 rounded text-sm">
            Confidence: {(data.confidence * 100).toFixed(0)}%
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="flex items-center gap-2 text-xl font-bold mb-6 text-legal-gold uppercase tracking-widest">
                <Gavel size={20} /> Procedural Timeline
              </h2>
              <Timeline steps={data.steps} />
            </section>

            <section className="bg-legal-navy/30 p-8 rounded-xl border border-white/5">
              <h2 className="text-xl font-bold mb-4 text-legal-gold underline underline-offset-8">AI Advisory</h2>
              <p className="text-gray-300 leading-relaxed first-letter:text-4xl first-letter:font-serif first-letter:text-legal-gold">
                {data.explanation}
              </p>
              <CitationPanel citations={data.citations} />
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-legal-navy/50 p-6 rounded-xl border border-white/5">
              <h3 className="flex items-center gap-2 font-bold text-legal-gold mb-4"><FileCheck size={18}/> Required Documents</h3>
              <ul className="space-y-3">
                {data.documents.map((doc: string, i: number) => (
                  <li key={i} className="text-sm flex items-center gap-2 text-gray-300">
                    <div className="w-1.5 h-1.5 bg-legal-gold rounded-full" /> {doc}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-legal-navy/50 p-6 rounded-xl border border-white/5">
              <h3 className="flex items-center gap-2 font-bold text-legal-gold mb-4"><Users size={18}/> Key Authorities</h3>
              <ul className="space-y-3">
                {data.authorities.map((auth: string, i: number) => (
                  <li key={i} className="text-sm flex items-center gap-2 text-gray-300">
                    <ShieldCheck size={14} className="text-legal-gold" /> {auth}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const Gavel = ({ size }: { size: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m14 13-5 5"/><path d="m3 21 3-3"/><path d="M9.5 14.5 4 20"/><path d="M11.5 12.5 17 7"/><path d="M12.5 11.5 7 17"/><path d="M14.5 9.5 20 4"/><path d="M16 8 2 22"/><path d="M18 6 4 20"/><path d="m21 3-5 5"/></svg>;