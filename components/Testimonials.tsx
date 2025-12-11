"use client";
import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Verified Buyer",
    content:
      "I've tried so many facial oils, but Veridian's Moringa Oil is a game changer. My skin feels hydrated and glows all day!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=sarah",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Verified Buyer",
    content:
      "The Moringa powder has replaced my morning multivitamin. I feel more energetic and focused without the coffee crash.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=michael",
  },
  {
    id: 3,
    name: "Emma Wilson",
    role: "Yoga Instructor",
    content:
      "Love the ethos of this brand. The sustainable packaging and the quality of the product are unmatched. Highly recommend!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=emma",
  },
];

export default function Testimonials() {
  return (
    <section className="section bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[var(--color-secondary)] font-medium tracking-wide uppercase text-sm">
            Community Love
          </span>
          <h2 className="text-4xl md:text-5xl font-[family-name:var(--font-heading)] text-[var(--color-primary)] mt-2">
            Stories from our{" "}
            <span className="italic text-[var(--color-secondary)]">
              Glowing
            </span>{" "}
            Customers
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-[#F9F9F7] p-8 rounded-[32px] relative group hover:bg-[#F3F0E7] transition-colors duration-300"
            >
              <Quote className="absolute top-8 right-8 w-10 h-10 text-[var(--color-primary)]/5 group-hover:text-[var(--color-primary)]/10 transition-colors" />

              <div className="flex gap-1 mb-6">
                {[...Array(item.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[var(--color-accent)] text-[var(--color-accent)]"
                  />
                ))}
              </div>

              <p className="text-[var(--color-primary)]/80 text-lg leading-relaxed mb-8 min-h-[100px]">
                "{item.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#E0E0E0] rounded-full overflow-hidden relative">
                  {/* Placeholder Avatar */}
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-[var(--color-primary)]">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[var(--color-primary)]/50 uppercase tracking-wide">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
