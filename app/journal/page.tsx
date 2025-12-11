"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar } from "lucide-react";

const articles = [
  {
    id: 1,
    title: "The Miracle Tree: Why Moringa is a Superfood for Skin",
    excerpt:
      "Discover the ancient secrets of Moringa Oleifera and how its rich antioxidant profile can transform your skincare routine.",
    date: "Oct 12, 2024",
    category: "Ingredients",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Morning Routine for Glowing, Hydrated Skin",
    excerpt:
      "A step-by-step guide to starting your day right, featuring our signature facial mist and serum combo.",
    date: "Sep 28, 2024",
    category: "Rituals",
    readTime: "4 min read",
  },
  {
    id: 3,
    title: "Sustainability: From Farm to Bottle",
    excerpt:
      "We take you behind the scenes to show how we ethically source our ingredients and support local farming communities.",
    date: "Sep 15, 2024",
    category: "Impact",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Understanding Facial Oils vs. Serums",
    excerpt:
      "Confused about the difference? We break down when and how to use oils and serums for maximum benefit.",
    date: "Aug 30, 2024",
    category: "Education",
    readTime: "3 min read",
  },
];

export default function JournalPage() {
  return (
    <main className="flex-grow pt-32 pb-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto mb-16 text-center md:text-left"
        >
          <span className="text-[var(--color-secondary)] font-medium tracking-wide uppercase text-sm">
            The Journal
          </span>
          <h1 className="text-4xl md:text-6xl font-[family-name:var(--font-heading)] text-[var(--color-primary)] mt-2">
            Stories of{" "}
            <span className="italic text-[var(--color-secondary)]">
              Wellness
            </span>{" "}
            & Nature
          </h1>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-12">
          {articles.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group border-b border-[var(--color-primary)]/10 pb-12 last:border-0"
            >
              <div className="grid md:grid-cols-[1fr_2fr] gap-8">
                {/* Meta Info */}
                <div className="space-y-2 md:text-right order-2 md:order-1">
                  <div className="inline-block px-3 py-1 border border-[var(--color-primary)]/20 rounded-full text-xs font-medium text-[var(--color-primary)]/60 mb-2">
                    {article.category}
                  </div>
                  <div className="flex items-center gap-2 justify-start md:justify-end text-sm text-[var(--color-primary)]/50">
                    <Calendar className="w-4 h-4" />
                    <span>{article.date}</span>
                  </div>
                  <p className="text-sm text-[var(--color-primary)]/50">
                    {article.readTime}
                  </p>
                </div>

                {/* Content */}
                <div className="order-1 md:order-2 space-y-4">
                  <h2 className="text-2xl md:text-3xl font-[family-name:var(--font-heading)] text-[var(--color-primary)] group-hover:text-[var(--color-secondary)] transition-colors cursor-pointer">
                    {article.title}
                  </h2>
                  <p className="text-[var(--color-primary)]/70 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <button className="flex items-center gap-2 text-[var(--color-primary)] font-medium group/btn pt-2">
                    Read Article
                    <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
}
