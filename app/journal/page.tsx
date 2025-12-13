"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar } from "lucide-react";
import { articles } from "@/lib/articles";
import Link from "next/link";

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
                  <Link href={`/journal/${article.slug}`}>
                    <h2 className="text-2xl md:text-3xl font-[family-name:var(--font-heading)] text-[var(--color-primary)] group-hover:text-[var(--color-secondary)] transition-colors cursor-pointer">
                      {article.title}
                    </h2>
                  </Link>
                  <p className="text-[var(--color-primary)]/70 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <Link
                    href={`/journal/${article.slug}`}
                    className="flex items-center gap-2 text-[var(--color-primary)] font-medium group/btn pt-2 w-fit"
                  >
                    Read Article
                    <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
}
