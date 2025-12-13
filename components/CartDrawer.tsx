"use client";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    toggleCart,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const handleCheckout = () => {
    toggleCart();
    if (isAuthenticated) {
      router.push("/checkout");
    } else {
      router.push("/login?redirect=/checkout");
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[400px] bg-[#F3F0E7] z-50 p-6 shadow-2xl flex flex-col"
          >
            <div className="flex justify-between items-center mb-8 border-b border-[#1A3C2B]/10 pb-6">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[var(--color-primary)]" />
                <span className="font-[family-name:var(--font-heading)] font-bold text-xl text-[var(--color-primary)]">
                  Your Cart
                </span>
                <span className="bg-[var(--color-primary)] text-[#F3F0E7] text-xs px-2 py-0.5 rounded-full">
                  {cartItems.length}
                </span>
              </div>
              <button
                onClick={toggleCart}
                className="p-2 hover:bg-[#1A3C2B]/5 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-[var(--color-primary)]" />
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center space-y-4 opacity-50">
                <ShoppingBag className="w-16 h-16" />
                <p>Your cart is empty</p>
                <button
                  onClick={toggleCart}
                  className="text-sm underline hover:text-[var(--color-secondary)]"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto space-y-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative w-20 h-24 bg-white rounded-xl flex-shrink-0 p-2">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h4 className="font-[family-name:var(--font-heading)] font-bold text-[var(--color-primary)]">
                          {item.name}
                        </h4>
                        <p className="text-sm opacity-60">
                          ${item.price.toFixed(2)}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-6 h-6 rounded-full border border-[#1A3C2B]/20 flex items-center justify-center hover:bg-[#1A3C2B] hover:text-white transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-6 h-6 rounded-full border border-[#1A3C2B]/20 flex items-center justify-center hover:bg-[#1A3C2B] hover:text-white transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col justify-between items-end py-1">
                      <p className="font-bold text-[var(--color-primary)]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs text-red-500 hover:text-red-700 underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {cartItems.length > 0 && (
              <div className="mt-auto border-t border-[#1A3C2B]/10 pt-6 space-y-4">
                <div className="flex justify-between items-center text-[var(--color-primary)]">
                  <span>Subtotal</span>
                  <span className="font-bold text-xl">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs opacity-50 text-center">
                  Shipping & taxes calculated at checkout
                </p>
                <button
                  onClick={handleCheckout}
                  className="w-full btn btn-primary py-4 text-sm uppercase tracking-widest"
                >
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
