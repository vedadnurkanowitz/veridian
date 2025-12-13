"use client";
import { useState } from "react";
import {
  ShoppingBag,
  Menu,
  Search,
  X,
  ChevronRight,
  Leaf,
  User,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CartDrawer from "./CartDrawer";
import SearchOverlay from "./SearchOverlay";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { toggleCart, cartCount } = useCart();
  const { isAuthenticated } = useAuth();

  const menuItems = [
    { name: "Shop", href: "/shop" },
    { name: "About", href: "/about" },
    { name: "Journal", href: "/journal" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 bg-[#F3F0E7]/80 backdrop-blur-md border-b border-[#1A3C2B]/5 shadow-sm"
      >
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsMenuOpen(true)}
            className="p-1 hover:bg-[#1A3C2B]/5 rounded-full transition-colors"
          >
            <Menu className="w-6 h-6 text-[var(--color-primary)] cursor-pointer" />
          </button>
          <Link href="/" className="hidden md:flex items-center gap-2 group">
            <div className="bg-[var(--color-primary)] p-1.5 rounded-tl-xl rounded-br-xl group-hover:rounded-xl transition-all duration-300">
              <Leaf className="w-4 h-4 text-[#F3F0E7]" fill="currentColor" />
            </div>
            {/* <span className="font-[family-name:var(--font-heading)] font-bold text-xl text-[var(--color-primary)] tracking-tight group-hover:opacity-80 transition-opacity">
              VERIDIAN
            </span> */}
          </Link>
        </div>

        <div className="absolute left-1/2 transform -translate-x-1/2 flex flex-col items-center">
          <Link href="/" className="md:hidden flex items-center gap-2">
            <Leaf
              className="w-5 h-5 text-[var(--color-primary)]"
              fill="currentColor"
            />
            <h1 className="font-[family-name:var(--font-heading)] font-bold text-xl text-[var(--color-primary)] tracking-tight">
              VERIDIAN
            </h1>
          </Link>
          <div className="hidden md:flex gap-8 text-[var(--color-primary)] font-medium text-sm tracking-wide">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="hover:text-[var(--color-secondary)] transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--color-secondary)] transition-all group-hover:w-full" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 text-[var(--color-primary)]">
          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-1 hover:scale-110 transition-transform"
          >
            <Search className="w-5 h-5" />
          </button>

          <Link
            href={isAuthenticated ? "/profile" : "/login"}
            className="p-1 hover:scale-110 transition-transform"
          >
            <User className="w-5 h-5" />
          </Link>

          <button
            onClick={toggleCart}
            className="relative p-1 hover:scale-110 transition-transform"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[var(--color-accent)] text-white text-[10px] flex items-center justify-center rounded-full font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </motion.nav>

      <CartDrawer />
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 left-0 bottom-0 w-full sm:w-[400px] bg-[#F3F0E7] z-50 p-8 shadow-2xl flex flex-col"
            >
              <div className="flex justify-between items-center mb-16">
                <div className="flex items-center gap-2">
                  <div className="bg-[var(--color-primary)] p-2 rounded-tl-xl rounded-br-xl">
                    <Leaf
                      className="w-6 h-6 text-[#F3F0E7]"
                      fill="currentColor"
                    />
                  </div>
                  {/* <span className="font-[family-name:var(--font-heading)] font-bold text-2xl text-[var(--color-primary)] tracking-tight">
                    VERIDIAN
                  </span> */}
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 hover:bg-[#1A3C2B]/5 rounded-full transition-colors group"
                >
                  <X className="w-6 h-6 text-[var(--color-primary)] group-hover:rotate-90 transition-transform duration-300" />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {menuItems.map((item, idx) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.1 }}
                    className="group flex items-center justify-between p-4 text-2xl font-[family-name:var(--font-heading)] text-[var(--color-primary)] hover:bg-[#1A3C2B]/5 rounded-xl transition-all"
                  >
                    <span className="group-hover:translate-x-2 transition-transform">
                      {item.name}
                    </span>
                    <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all text-[var(--color-secondary)]" />
                  </motion.a>
                ))}
              </div>

              <div className="mt-auto border-t border-[#1A3C2B]/10 pt-8">
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-white p-4 rounded-2xl">
                    <p className="text-xs text-[var(--color-primary)]/60 mb-1">
                      New Collection
                    </p>
                    <p className="font-bold text-[var(--color-primary)]">
                      Summer Essentials
                    </p>
                  </div>
                  <div className="bg-[#1A3C2B] p-4 rounded-2xl text-[#F3F0E7]">
                    <p className="text-xs opacity-60 mb-1">Limited Offer</p>
                    <p className="font-bold">Get 20% Off</p>
                  </div>
                </div>
                <div className="flex gap-4 text-[var(--color-primary)]/40 text-sm">
                  <a href="#" className="hover:text-[var(--color-primary)]">
                    Instagram
                  </a>
                  <a href="#" className="hover:text-[var(--color-primary)]">
                    Facebook
                  </a>
                  <a href="#" className="hover:text-[var(--color-primary)]">
                    Email
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
