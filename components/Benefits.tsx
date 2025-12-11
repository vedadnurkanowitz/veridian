"use client";
import { motion } from "framer-motion";
import { Leaf, Sun, Coffee } from "lucide-react";

const benefits = [
  {
    icon: Sun,
    title: "Fuel Your Day, Naturally",
    description:
      "Our pure Moringa Powder is packed with vitamins and minerals to support digestion and overall wellness. Simply mix into your smoothies, juices, or yogurt!",
    tag: "#SuperfoodPowder",
  },
  {
    icon: Coffee,
    title: "Sip Your Way to Balance",
    description:
      "Enjoy a soothing cup of Moringa Tea. Known for aiding digestion and providing a gentle, natural energy lift without the jitters.",
    tag: "#YourPerfectWellnessRitual",
  },
  {
    icon: Leaf,
    title: "Daily Nutrients, Zero Hassle",
    description:
      "Our Moringa Capsules are perfect for busy lives, providing sustained natural energy and essential nutrients on the go. Take control of your health today.",
    tag: "#YourHealthToday",
  },
];

export default function Benefits() {
  return (
    <section className="section bg-white text-[var(--color-primary)]">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">Why Moringa?</h2>
          <div className="w-24 h-1 bg-[var(--color-accent)] mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group p-8 rounded-[24px] bg-[var(--color-bg)] hover:bg-[var(--color-primary)] hover:text-[var(--color-text-light)] transition-all duration-500"
            >
              <div className="w-12 h-12 bg-[var(--color-secondary)]/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-white/20">
                <item.icon className="w-6 h-6 text-[var(--color-primary)] group-hover:text-white" />
              </div>

              <h3 className="text-2xl mb-4 font-[family-name:var(--font-heading)] text-inherit">
                {item.title}
              </h3>
              <p className="mb-6 opacity-80 leading-relaxed">
                {item.description}
              </p>

              <span className="text-sm font-medium text-[var(--color-accent)] uppercase tracking-wider">
                {item.tag}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
