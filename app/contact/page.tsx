"use client";
import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="flex-grow pt-32 pb-20">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <span className="text-[var(--color-secondary)] font-medium tracking-wide uppercase text-sm">
              Get in Touch
            </span>
            <h1 className="text-4xl md:text-5xl font-[family-name:var(--font-heading)] text-[var(--color-primary)]">
              We'd Love to Hear From You
            </h1>
            <p className="text-[var(--color-primary)]/70 text-lg">
              Have a question about our products, ingredients, or sustainability
              practices? Send us a message and we'll get back to you as soon as
              nature allows.
            </p>

            <div className="space-y-6 pt-4">
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-full text-[var(--color-primary)] shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[var(--color-primary)] mb-1">
                    Visit Us
                  </h3>
                  <p className="text-[var(--color-primary)]/70">
                    123 Green Valley Lane
                    <br />
                    Portland, OR 97204
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-full text-[var(--color-primary)] shadow-sm">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[var(--color-primary)] mb-1">
                    Email Us
                  </h3>
                  <p className="text-[var(--color-primary)]/70">
                    hello@veridian.com
                    <br />
                    support@veridian.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-full text-[var(--color-primary)] shadow-sm">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[var(--color-primary)] mb-1">
                    Call Us
                  </h3>
                  <p className="text-[var(--color-primary)]/70">
                    +1 (555) 123-4567
                    <br />
                    Mon-Fri, 9am - 5pm PST
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 md:p-10 rounded-[32px] shadow-sm border border-[var(--color-primary)]/5"
          >
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="firstName"
                    className="text-sm font-medium text-[var(--color-primary)]"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border-transparent focus:bg-white focus:border-[var(--color-primary)] focus:ring-0 transition-all outline-none"
                    placeholder="Jane"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="lastName"
                    className="text-sm font-medium text-[var(--color-primary)]"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border-transparent focus:bg-white focus:border-[var(--color-primary)] focus:ring-0 transition-all outline-none"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-[var(--color-primary)]"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border-transparent focus:bg-white focus:border-[var(--color-primary)] focus:ring-0 transition-all outline-none"
                  placeholder="jane@example.com"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-[var(--color-primary)]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border-transparent focus:bg-white focus:border-[var(--color-primary)] focus:ring-0 transition-all outline-none resize-none"
                  placeholder="How can we help you?"
                />
              </div>

              <button type="submit" className="w-full btn btn-primary">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
