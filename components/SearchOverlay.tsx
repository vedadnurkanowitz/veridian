"use client";
import { Search, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const recentSearches = [
    "Moringa Oil",
    "Organic Powder",
    "Skin Care",
    "Wellness Tea",
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-[#F3F0E7]/95 backdrop-blur-xl z-[60] flex flex-col pt-32 px-6"
        >
          <button
            onClick={onClose}
            className="absolute top-8 right-8 p-2 hover:bg-[#1A3C2B]/5 rounded-full transition-colors"
          >
            <X className="w-8 h-8 text-[var(--color-primary)]" />
          </button>

          <div className="w-full max-w-3xl mx-auto">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="relative border-b-2 border-[#1A3C2B] mb-12"
            >
              <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 text-[var(--color-primary)] opacity-50" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                className="w-full bg-transparent text-4xl md:text-6xl font-[family-name:var(--font-heading)] text-[var(--color-primary)] py-8 pl-16 pr-4 focus:outline-none placeholder:text-[var(--color-primary)]/20"
              />
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-sm uppercase tracking-widest text-[var(--color-primary)]/50 mb-6 font-medium">
                Recent Searches
              </p>
              <div className="flex flex-wrap gap-4">
                {recentSearches.map((term, idx) => (
                  <button
                    key={idx}
                    className="flex items-center gap-2 bg-white px-6 py-3 rounded-full text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-all group"
                  >
                    {term}
                    <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
