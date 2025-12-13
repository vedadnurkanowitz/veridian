"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function OrderConfirmationPage() {
  return (
    <div className="min-h-screen pt-24 pb-12 bg-[#F3F0E7] flex items-center justify-center">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-lg text-center"
        >
          <div className="w-20 h-20 bg-[var(--color-secondary)]/20 text-[var(--color-secondary)] rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10" />
          </div>

          <h1 className="text-2xl font-bold mb-4 text-[var(--color-primary)]">
            Order Confirmed!
          </h1>

          <p className="text-[var(--color-primary)]/70 mb-8">
            Thank you for your purchase. We have received your order and will
            begin processing it right away.
          </p>

          <div className="space-y-3">
            <Link
              href="/shop"
              className="block w-full py-3 rounded-xl bg-[var(--color-primary)] text-white font-bold hover:bg-[var(--color-primary-light)] transition-all"
            >
              Continue Shopping
            </Link>
            <Link
              href="/profile"
              className="block w-full py-3 rounded-xl border border-[var(--color-primary)]/10 text-[var(--color-primary)] font-bold hover:bg-[var(--color-primary)]/5 transition-all"
            >
              View My Order
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
