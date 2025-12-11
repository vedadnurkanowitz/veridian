"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-2 flex flex-col items-center justify-center overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-secondary)]/20 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--color-accent)]/10 rounded-full blur-[80px] -z-10" />

      <div className="container grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left space-y-8"
        >
          <div className="inline-block px-4 py-1.5 border border-[var(--color-primary)]/30 rounded-full text-[var(--color-primary)] text-sm font-medium tracking-wide">
            #BeautyFromNature
          </div>

          <h1 className="text-5xl md:text-7xl font-[family-name:var(--font-heading)] text-[var(--color-primary)] leading-tight">
            Nature's Secret for{" "}
            <span className="italic text-[var(--color-secondary)]">
              Radiant
            </span>{" "}
            Skin.
          </h1>

          <p className="text-lg text-[var(--color-primary)]/80 max-w-md mx-auto md:mx-0">
            Moringa Oil is a light, deeply nourishing elixir rich in
            antioxidants. Use it to moisturize, reduce fine lines, and give your
            skin a beautiful, healthy glow.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="btn btn-primary">Shop Moringa Oil</button>
            <button className="btn bg-white border border-[var(--color-primary)]/20 text-[var(--color-primary)] hover:bg-[var(--color-bg)]">
              View All Products
            </button>
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full max-w-lg mx-auto group bg-[#f3f0e7]">
            {/* Using the reference image as the main visual for now */}
            <Image
              src="/hero-background.png"
              alt="Moringa Collection Flatlay"
              fill
              className="object-cover rounded-[32px] transform rotate-2 group-hover:rotate-0 transition-transform duration-700"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
