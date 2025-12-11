"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="py-24 px-4 bg-[var(--color-primary)] overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[var(--color-secondary)]/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--color-accent)]/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />

      <div className="container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto space-y-8"
        >
          <h2 className="text-4xl md:text-5xl font-[family-name:var(--font-heading)] text-[#F3F0E7]">
            Join the{" "}
            <span className="text-[var(--color-secondary)] italic">
              Wellness
            </span>{" "}
            Club
          </h2>
          <p className="text-[#F3F0E7]/70 text-lg">
            Sign up for our newsletter to receive exclusive offers, wellness
            tips, and 10% off your first order.
          </p>

          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-grow px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:bg-white/20 transition-colors backdrop-blur-sm"
            />
            <button className="btn bg-[var(--color-secondary)] text-[var(--color-primary)] hover:bg-white px-8">
              Subscribe <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </form>

          <p className="text-xs text-[#F3F0E7]/40 mt-4">
            By subscribing you agree to our Terms & Conditions and Privacy
            Policy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
