"use client";
import React from "react";
import { motion } from "framer-motion";
import { Leaf, Award, Heart } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="flex-grow pb-20 overflow-hidden">
      {/* Hero Section */}
      <section className="container flex justify-items-center min-h-screen mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div className="space-y-6">
            <span className="text-[var(--color-secondary)] font-medium tracking-wide uppercase text-sm">
              Our Story
            </span>
            <h1 className="text-4xl md:text-6xl font-[family-name:var(--font-heading)] text-[var(--color-primary)] leading-tight">
              Rooted in Nature, <br />
              <span className="italic font-normal text-[var(--color-secondary)]">
                Crafted for You.
              </span>
            </h1>
            <p className="text-lg text-[var(--color-primary)]/80 leading-relaxed">
              Veridian was born from a simple belief: that nature holds the key
              to true radiance. Our journey began in the lush fields where
              Moringa trees sway, discovering the potent, healing properties of
              this miracle plant.
            </p>
          </div>
          <div className="relative aspect-square w-full rounded-[32px] overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-700">
            {/* Placeholder for About Image */}
            <div className="absolute inset-0 flex items-center justify-center text-[var(--color-primary)]/10">
              <Image
                src="/assets/about-image.png"
                alt="About"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Values Section */}
      <section className="bg-white py-24 mb-24">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-[family-name:var(--font-heading)] text-[var(--color-primary)] mb-4">
              Our Core Values
            </h2>
            <p className="text-[var(--color-primary)]/70">
              We promise purity, sustainability, and transparency in every
              bottle.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Leaf,
                title: "100% Organic",
                description:
                  " sourced directly from certified organic farms, ensuring no harmful chemicals touch your skin.",
              },
              {
                icon: Heart,
                title: "Cruelty Free",
                description:
                  "We love our furry friends. None of our products are tested on animals, ever.",
              },
              {
                icon: Award,
                title: "Premium Quality",
                description:
                  "Small batch production allows us to maintain the highest standards of potency and freshness.",
              },
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-[#F3F0E7] p-8 rounded-[24px] text-center space-y-4 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-[var(--color-primary)]/10 text-[var(--color-primary)] rounded-full flex items-center justify-center mx-auto">
                  <value.icon className="w-6 h-6" />
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-xl text-[var(--color-primary)]">
                  {value.title}
                </h3>
                <p className="text-[var(--color-primary)]/70 text-sm">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Simple Team/Bottom Section */}
      <section className="container text-center">
        <h2 className="text-2xl font-[family-name:var(--font-heading)] text-[var(--color-primary)] mb-4">
          Join our Journey
        </h2>
        <p className="max-w-xl mx-auto text-[var(--color-primary)]/70 mb-8">
          Follow us as we continue to explore the best natural ingredients the
          world has to offer.
        </p>
        <button className="btn btn-primary">Read Our Journal</button>
      </section>
    </main>
  );
}
