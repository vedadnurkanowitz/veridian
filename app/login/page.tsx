"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Leaf, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { Suspense } from "react";

const Content = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login, isLoading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      const redirect = searchParams.get("redirect") || "/profile";
      router.push(redirect);
    } catch (err: any) {
      setError(err.message || "Failed to login");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md w-full glass-card relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Leaf className="w-32 h-32 text-[var(--color-primary)]" />
      </div>

      <div className="relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-[var(--color-primary)]/70">
            Sign in to access your Veridian account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[var(--color-primary)] mb-2"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#1A3C2B]/10 bg-white/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)] transition-all"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-[var(--color-primary)] mb-2"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#1A3C2B]/10 bg-white/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)] transition-all"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 rounded-xl bg-[var(--color-primary)] text-white font-bold hover:bg-[var(--color-primary-light)] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Signing In...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-[var(--color-primary)]/70">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="text-[var(--color-primary)] font-bold hover:underline"
          >
            Create Account
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default function LoginPage() {
  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center px-4">
      <Suspense fallback={<div>Loading...</div>}>
        <Content />
      </Suspense>
    </div>
  );
}
