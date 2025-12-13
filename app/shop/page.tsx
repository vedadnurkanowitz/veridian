"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ShoppingBag, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";

const products = [
  {
    id: 1,
    name: "Pure Moringa Oil",
    price: 32.0,
    image: "/assets/moringa-pure-oil.png", // detailed placeholders
    tag: "Best Seller",
  },
  {
    id: 2,
    name: "Moringa Facial Mist",
    price: 24.0,
    image: "/assets/moringa-facial-mist.png",
    tag: "New",
  },
  {
    id: 3,
    name: "Body Butter",
    price: 45.0,
    image: "/assets/moringa-body-butter.png",
  },
  {
    id: 4,
    name: "Exfoliating Scrub",
    price: 28.0,
    image: "/assets/exfoliating-scrub.png",
  },
  {
    id: 5,
    name: "Hair Serum",
    price: 38.0,
    image: "/assets/moringa-hair-serum.png",
  },
  {
    id: 6,
    name: "Lip Balm",
    price: 12.0,
    image: "/assets/moringa-lip-balm.png",
  },
];

export default function ShopPage() {
  const { addToCart } = useCart();

  return (
    <main className="flex-grow pt-32 pb-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <span className="text-[var(--color-secondary)] font-medium tracking-wide uppercase text-sm">
            Our Collection
          </span>
          <h1 className="text-4xl md:text-5xl font-[family-name:var(--font-heading)] text-[var(--color-primary)]">
            Curated for Your Skin
          </h1>
          <p className="text-[var(--color-primary)]/70">
            Discover the healing power of nature with our sustainably sourced,
            organic moringa products.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/5] bg-white rounded-[24px] overflow-hidden mb-4 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="absolute inset-0 bg-[#F5F5F0] group-hover:bg-[#f0eee6] transition-colors" />

                {/* Placeholder for Product Image */}
                <div className="absolute inset-0 flex items-center justify-center text-[var(--color-primary)]/20">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105 cursor-pointer"
                  />
                </div>

                {product.tag && (
                  <div className="absolute top-4 left-4 bg-[var(--color-white)]/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[var(--color-primary)] tracking-wide">
                    {product.tag}
                  </div>
                )}

                <button
                  onClick={() =>
                    addToCart({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.image,
                    })
                  }
                  className="absolute bottom-4 right-4 w-10 h-10 bg-[var(--color-primary)] text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-[var(--color-primary-light)]"
                >
                  <ShoppingBag size={18} />
                </button>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-[family-name:var(--font-heading)] text-lg text-[var(--color-primary)]">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-[var(--color-accent)] text-[var(--color-accent)]" />
                    <span className="text-xs font-medium text-[var(--color-primary)]/60">
                      4.9
                    </span>
                  </div>
                </div>
                <p className="text-[var(--color-secondary)] font-medium">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
