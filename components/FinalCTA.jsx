"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center px-6 py-40 bg-[#000000] overflow-hidden">
      {/* Glowing orb behind content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[900px] h-[900px] rounded-full bg-[radial-gradient(circle,rgba(0,255,255,0.15)_0%,transparent_70%)] blur-3xl opacity-80 animate-pulse"></div>
      </div>

      {/* Text + Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-3xl"
      >
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Let’s Build the{" "}
          <span className="text-[var(--orbit-accent)] drop-shadow-[0_0_25px_rgba(0,255,255,0.6)]">
            Future
          </span>{" "}
          Together
        </h2>

        <p className="text-lg md:text-xl text-white/70 mb-10 leading-relaxed">
          OrbitCorp merges human intuition and quantum computation to create
          intelligence that evolves with you. Join the movement — shape the next
          era of innovation.
        </p>

        <div className="flex gap-6 justify-center flex-wrap">
          <Link
            href="/contact"
            className="px-8 py-3 rounded-full font-semibold text-black bg-[var(--orbit-accent)] hover:shadow-[0_0_40px_rgba(0,255,255,0.7)] transition-all duration-300"
          >
            Get in Touch
          </Link>
          <Link
            href="/about"
            className="px-8 py-3 rounded-full font-semibold text-[var(--orbit-accent)] border border-[var(--orbit-accent)] hover:bg-[var(--orbit-accent)] hover:text-black hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] transition-all duration-300"
          >
            Learn More
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
