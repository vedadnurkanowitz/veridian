"use client";
import { Facebook, Instagram, Twitter, Leaf } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary)] text-[var(--color-text-light)] py-16">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-[#F3F0E7] p-1.5 rounded-tl-xl rounded-br-xl">
                <Leaf
                  className="w-5 h-5 text-[var(--color-primary)]"
                  fill="currentColor"
                />
              </div>
              <h2 className="text-2xl font-[family-name:var(--font-heading)]">
                VERIDIAN
              </h2>
            </div>
            <p className="opacity-70 leading-relaxed">
              Nature's secret for radiant skin and daily wellness. Sustainably
              sourced moringa for your modern ritual.
            </p>
            <div className="flex gap-4">
              <Instagram className="w-5 h-5 cursor-pointer hover:text-[var(--color-accent)] transition-colors" />
              <Facebook className="w-5 h-5 cursor-pointer hover:text-[var(--color-accent)] transition-colors" />
              <Twitter className="w-5 h-5 cursor-pointer hover:text-[var(--color-accent)] transition-colors" />
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-6 text-lg">Shop</h3>
            <ul className="space-y-4 opacity-70">
              <li>
                <a
                  href="#"
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  All Products
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  Moringa Oil
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  Powder
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  Capsules
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-6 text-lg">Company</h3>
            <ul className="space-y-4 opacity-70">
              <li>
                <a
                  href="#"
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  Sustainability
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  Journal
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-6 text-lg">Newsletter</h3>
            <p className="opacity-70 mb-4">
              Join our community for wellness tips and exclusive offers.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-[var(--color-accent)] transition-colors placeholder:text-white/40"
              />
              <button className="bg-[var(--color-accent)] text-white px-4 py-2 rounded-lg hover:brightness-110 transition-all font-medium">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center opacity-40 text-sm">
          <p>© 2024 Veridian Wellness. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
