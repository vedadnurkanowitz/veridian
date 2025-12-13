"use client";
import { Search, X, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { products } from "@/lib/products";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const filteredProducts =
    query.length > 0
      ? products.filter((product) =>
          product.name.toLowerCase().includes(query.toLowerCase())
        )
      : [];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-[#F3F0E7]/95 backdrop-blur-xl z-[60] flex flex-col pt-32 px-6 overflow-y-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-8 right-8 p-2 hover:bg-[#1A3C2B]/5 rounded-full transition-colors"
          >
            <X className="w-8 h-8 text-[var(--color-primary)]" />
          </button>

          <div className="w-full max-w-3xl mx-auto pb-20">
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
              {query.length > 0 ? (
                <div>
                  <p className="text-sm uppercase tracking-widest text-[var(--color-primary)]/50 mb-6 font-medium">
                    {filteredProducts.length} Results Found
                  </p>
                  <div className="space-y-4">
                    {filteredProducts.map((product) => (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={product.id}
                        className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/50 transition-colors group"
                      >
                        <div className="flex items-center gap-4">
                          <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <h4 className="text-xl font-[family-name:var(--font-heading)] text-[var(--color-primary)]">
                              {product.name}
                            </h4>
                            <p className="text-sm text-[var(--color-primary)]/60">
                              ${product.price.toFixed(2)}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            addToCart({
                              id: product.id,
                              name: product.name,
                              price: product.price,
                              image: product.image,
                            });
                            onClose();
                          }}
                          className="btn btn-secondary py-2 px-4 text-sm flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          Add <ShoppingBag size={16} />
                        </button>
                      </motion.div>
                    ))}
                    {filteredProducts.length === 0 && (
                      <p className="text-[var(--color-primary)]/60 italic">
                        No products found matching "{query}".
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-sm uppercase tracking-widest text-[var(--color-primary)]/50 mb-6 font-medium">
                    Recent Searches
                  </p>
                  <div className="flex flex-wrap gap-4">
                    {[
                      "Moringa Oil",
                      "Organic Powder",
                      "Skin Care",
                      "Wellness Tea",
                    ].map((term, idx) => (
                      <button
                        key={idx}
                        onClick={() => setQuery(term)}
                        className="flex items-center gap-2 bg-white px-6 py-3 rounded-full text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-all"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
