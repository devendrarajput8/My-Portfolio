"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Certifications } from "@/components/sections/Certifications";
import { CustomCursor } from "@/components/animations/CustomCursor";

export default function CertificationsPage() {
  return (
      <div className="relative z-10 min-h-screen text-primary-text">
        <CustomCursor />



        <Navbar />

        <main id="main-content" className="pt-20">
          <Certifications />
        </main>

        <Footer />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="fixed bottom-8 right-8 z-40"
        >
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-12 h-12 rounded-xl glass-strong flex items-center justify-center hover:bg-secondary-bg hover:border-primary-accent/50 transition-all shadow-lg shadow-primary-accent/10"
            aria-label="Back to top"
          >
            <svg className="w-6 h-6 gradient-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </motion.div>
      </div>
  );
}