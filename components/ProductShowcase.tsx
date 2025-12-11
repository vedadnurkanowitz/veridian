"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

const products = [
  {
    id: 1,
    name: "Moringa Oil",
    tagline: "Deeply Nourishing Elixir",
    price: 34.0,
    image: "/assets/moringa-oil.png",
  },
  {
    id: 2,
    name: "Moringa Powder",
    tagline: "Pure Vitamin Boost",
    price: 28.0,
    image: "/assets/moringa-powder.png",
  },
  {
    id: 3,
    name: "Moringa Capsules",
    tagline: "Daily Essentials",
    price: 24.0,
    image: "/assets/moringa-capsules.png",
  },
];

export default function ProductShowcase() {
  const { addToCart } = useCart();

  return (
    <section className="section bg-[var(--color-bg)]">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-between items-end mb-12"
        >
          <div>
            <h2 className="text-4xl font-[family-name:var(--font-heading)] mb-2">
              Our Collection
            </h2>
            <p className="text-[var(--color-primary)]/70">
              Pure, organic essentials for your daily ritual.
            </p>
          </div>
          <a
            href="#"
            className="hidden md:flex items-center gap-2 text-[var(--color-primary)] font-medium hover:gap-3 transition-all"
          >
            Shop All <ChevronRight size={18} />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] mb-6 overflow-hidden rounded-[24px] bg-white">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <button
                  onClick={() =>
                    addToCart({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.image,
                    })
                  }
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-20 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 btn bg-white text-[var(--color-primary)] shadow-lg min-w-[140px]"
                >
                  Quick Add
                </button>
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-[family-name:var(--font-heading)] mb-1">
                  {product.name}
                </h3>
                <p className="text-sm text-[var(--color-primary)]/60 mb-2">
                  {product.tagline}
                </p>
                <p className="font-semibold text-lg">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-[var(--color-primary)] font-medium"
          >
            Shop All <ChevronRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
