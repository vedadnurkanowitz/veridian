"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle } from "lucide-react";

export default function Ingredients() {
  return (
    <section className="section bg-[#Ebebe6] overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-all duration-700">
              <Image
                src="/assets/moringa-fields.png"
                alt="Moringa Leaves"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <p className="text-sm font-medium uppercase tracking-wider mb-2 text-[var(--color-secondary)]">
                  Sourced with Care
                </p>
                <h3 className="text-3xl font-[family-name:var(--font-heading)] text-[var(--color-light)]">
                  Direct from the Farm
                </h3>
              </div>
            </div>
            {/* Decorative blob or element */}
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-[var(--color-secondary)]/20 rounded-full blur-[60px] -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-[family-name:var(--font-heading)] text-[var(--color-primary)] mb-6">
                Pure, Potent, &{" "}
                <span className="text-[var(--color-secondary)] italic">
                  Proven.
                </span>
              </h2>
              <p className="text-lg text-[var(--color-primary)]/70 leading-relaxed">
                We believe in transparency. Our products are crafted with a
                single hero ingredient: organic Moringa Oleifera. No fillers, no
                synthetics, just nature's most potent superfood.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: "100% Organic Certified",
                  desc: "Grown without pesticides or harmful chemicals.",
                },
                {
                  title: "Cold-Pressed Extraction",
                  desc: "Preserves the maximum amount of nutrients and antioxidants.",
                },
                {
                  title: "Ethically Sourced",
                  desc: "Supporting local farming communities with fair wages.",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 p-4 bg-white/50 rounded-2xl border border-[var(--color-primary)]/5 hover:bg-white transition-colors duration-300"
                >
                  <div className="mt-1 text-[var(--color-secondary)]">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[var(--color-primary)]">
                      {item.title}
                    </h4>
                    <p className="text-[var(--color-primary)]/60 text-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn btn-primary">Learn About Our Process</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
