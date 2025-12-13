"use client";
import React from "react";
import { motion } from "framer-motion";
import { Leaf, Award, Heart, Sprout, Sun, Droplets } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="flex-grow pt-32 pb-20 overflow-hidden">
      {/* Hero Section */}
      <section className="container mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          <div className="space-y-8">
            <span className="text-[var(--color-secondary)] font-medium tracking-wide uppercase text-sm">
              Our Story
            </span>
            <h1 className="text-5xl md:text-7xl font-[family-name:var(--font-heading)] text-[var(--color-primary)] leading-[1.1]">
              Rooted in Nature, <br />
              <span className="italic font-normal text-[var(--color-secondary)]">
                Crafted for You.
              </span>
            </h1>
            <p className="text-lg text-[var(--color-primary)]/80 leading-relaxed max-w-md">
              Veridian was born from a simple belief: that nature holds the key
              to true radiance. Our journey began in the lush fields of Ghana,
              where the Moringa tree—known as the &quot;Miracle
              Tree&quot;—thrives.
            </p>
            <div className="flex gap-4">
              <Link href="/shop" className="btn btn-primary">
                Expert Our Collection
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/5] w-full rounded-[32px] overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-700">
            <Image
              src="/assets/about-image.png"
              alt="Veridian Founder in Moringa Field"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>
      </section>

      {/* Values Section */}
      <section className="bg-white py-24 mb-24 rounded-[48px] mx-4 md:mx-8 relative overflow-hidden">
        <div className="container relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-[family-name:var(--font-heading)] text-[var(--color-primary)] mb-6">
              The Veridian Promise
            </h2>
            <p className="text-[var(--color-primary)]/70 text-lg">
              We promise purity, sustainability, and transparency in every
              bottle. No compromises, ever.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: Leaf,
                title: "100% Organic",
                description:
                  "Sourced directly from certified organic farms, ensuring no harmful chemicals touch your skin or the soil.",
              },
              {
                icon: Heart,
                title: "Cruelty Free",
                description:
                  "Beauty shouldn't hurt. None of our products are tested on animals, and they never will be.",
              },
              {
                icon: Award,
                title: "Small Batch",
                description:
                  "Handcrafted in small batches to preserve potency and ensure the highest quality control.",
              },
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="text-center space-y-6 group"
              >
                <div className="w-20 h-20 bg-[#F3F0E7] text-[var(--color-primary)] rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-heading)] text-2xl text-[var(--color-primary)] mb-3">
                    {value.title}
                  </h3>
                  <p className="text-[var(--color-primary)]/70 leading-relaxed px-4">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seed to Shelf Process */}
      <section className="container mb-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative h-[600px] bg-[#E5E5E5] rounded-[32px] overflow-hidden">
            <Image
              src="/assets/about-moringa-fields.png"
              alt="Process"
              fill
              className="object-cover"
            />
          </div>
          <div className="order-1 md:order-2 space-y-12">
            <div className="space-y-4">
              <span className="text-[var(--color-secondary)] font-medium tracking-wide uppercase text-sm">
                Seed to Shelf
              </span>
              <h2 className="text-4xl md:text-5xl font-[family-name:var(--font-heading)] text-[var(--color-primary)]">
                Meticulously Crafted
              </h2>
            </div>

            <div className="space-y-8">
              {[
                {
                  title: "Sowing",
                  desc: "Organic seeds planted in nutrient-rich volcanic soil.",
                  icon: Sprout,
                },
                {
                  title: "Growing",
                  desc: "Sun-grown naturally without synthetic pesticides.",
                  icon: Sun,
                },
                {
                  title: "Extraction",
                  desc: "Cold-pressed extraction to retain 100% of vitamins.",
                  icon: Droplets,
                },
              ].map((step, idx) => (
                <div key={idx} className="flex gap-6 items-start">
                  <div className="mt-1 bg-white p-3 rounded-xl shadow-sm">
                    <step.icon className="w-6 h-6 text-[var(--color-secondary)]" />
                  </div>
                  <div>
                    <h4 className="text-xl font-[family-name:var(--font-heading)] text-[var(--color-primary)] mb-1">
                      {step.title}
                    </h4>
                    <p className="text-[var(--color-primary)]/70">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder's Note */}
      <section className="bg-[var(--color-primary)] text-[#F3F0E7] py-24 mx-4 md:mx-8 rounded-[48px] text-center mb-24 mt-24">
        <div className="container max-w-3xl space-y-8">
          <QuoteIcon className="w-12 h-12 mx-auto text-[var(--color-secondary)] opacity-50" />
          <p className="text-2xl md:text-3xl leading-relaxed font-light italic opacity-90">
            "I started Veridian because I was tired of skincare labels I
            couldn't understand. I wanted to go back to the basics—to
            ingredients that are alive, potent, and truly effective. Moringa
            changed my skin, and I hope it changes yours too."
          </p>
          <div className="pt-8 space-y-2">
            <h4 className="text-xl font-[family-name:var(--font-heading)]">
              Elena Vance
            </h4>
            <p className="text-sm opacity-60 uppercase tracking-widest">
              Founder & CEO
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container text-center py-24">
        <h2 className="text-3xl md:text-4xl font-[family-name:var(--font-heading)] text-[var(--color-primary)] mb-6">
          Explore Our World
        </h2>
        <p className="max-w-xl mx-auto text-[var(--color-primary)]/70 mb-10 text-lg">
          Dive deeper into the science of Moringa and our sustainability
          initiatives on our journal.
        </p>
        <Link href="/journal" className="btn btn-primary px-8 py-4 text-lg">
          Read Our Journal
        </Link>
      </section>
    </main>
  );
}

function QuoteIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
    </svg>
  );
}
