"use client";

import React, { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import {
  LogOut,
  Package,
  User as UserIcon,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

export default function ProfilePage() {
  const { user, logout, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex items-center justify-center">
        <div className="animate-pulse text-[var(--color-primary)]">
          Loading...
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h1 className="text-3xl font-bold mb-2">My Profile</h1>
              <p className="text-[var(--color-primary)]/70">
                Manage your account and view orders
              </p>
            </div>
            <button
              onClick={logout}
              className="px-6 py-2 rounded-xl border border-red-200 text-red-600 font-medium hover:bg-red-50 transition-colors flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </motion.div>

          {/* User Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card mb-8 grid md:grid-cols-3 gap-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center text-[var(--color-primary)]">
                <UserIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-[var(--color-primary)]/60">
                  Full Name
                </p>
                <p className="font-bold">{user.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center text-[var(--color-primary)]">
                <span className="text-lg font-bold">@</span>
              </div>
              <div>
                <p className="text-sm text-[var(--color-primary)]/60">Email</p>
                <p className="font-bold">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center text-[var(--color-primary)]">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-[var(--color-primary)]/60">
                  Member Since
                </p>
                <p className="font-bold">
                  {new Date(user.joinedDate).toLocaleDateString()}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Recent Orders - Mock Data */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Package className="w-5 h-5" />
              Recent Orders
            </h2>

            <div className="space-y-4">
              {/* This is a placeholder for empty state or mock orders */}
              <div className="bg-white p-8 rounded-2xl border border-[#1A3C2B]/5 text-center">
                <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">
                  <Package className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold mb-2">No orders yet</h3>
                <p className="text-[var(--color-primary)]/60 mb-6">
                  Looks like you haven't made any purchases yet. Discover our
                  pure Moringa products.
                </p>
                <a href="/shop" className="btn btn-primary">
                  Start Shopping
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
