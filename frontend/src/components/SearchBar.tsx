"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/analyze?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-3xl">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Describe your legal issue (e.g., 'Land encroachment by neighbor')..."
        className="w-full bg-legal-navy/50 border-2 border-legal-gold/30 p-6 pl-14 rounded-full text-white backdrop-blur-md focus:border-legal-gold outline-none transition-all shadow-2xl"
      />
      <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-legal-gold w-6 h-6" />
      <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-legal-gold text-black px-6 py-2 rounded-full font-bold hover:bg-white transition-colors">
        Analyze
      </button>
    </form>
  );
}