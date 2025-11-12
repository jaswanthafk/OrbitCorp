"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageTransition from "@/components/PageTransition";

gsap.registerPlugin(ScrollTrigger);

export default function VisionPage() {
  useEffect(() => {
    gsap.to("body", {
      backgroundColor: "#000000",
      scrollTrigger: {
        trigger: ".vision-root",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });
  }, []);

  return (
    <PageTransition>
      {" "}
      <main className="vision-root relative bg-[var(--orbit-dark)] text-[var(--orbit-light)] overflow-hidden">
        {/* ==== SECTION 1: Vision Intro ==== */}
        <section className="min-h-screen flex flex-col items-center justify-center px-8 md:px-16 text-center relative">
          {/* Glows */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/3 left-1/2 w-[600px] h-[600px] bg-[var(--orbit-accent)]/10 blur-[150px] -translate-x-1/2" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[var(--orbit-accent)]/10 blur-[120px]" />
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-6xl md:text-7xl font-bold mb-8"
          >
            Our <span className="text-[var(--orbit-accent)]">Vision</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="max-w-3xl text-lg md:text-xl opacity-80 leading-relaxed"
          >
            At OrbitCorp, our vision transcends technology. We aim to redefine
            intelligence — crafting systems that don’t just calculate, but
            understand. We envision a future where AI and quantum computing
            co-evolve to create a world of intuitive, predictive
            decision-making.
          </motion.p>

          {/* Buttons */}
          <div className="mt-12 flex flex-col md:flex-row items-center gap-6">
            <Link href="/solution">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-3 rounded-full border border-[var(--orbit-accent)] text-[var(--orbit-accent)] hover:bg-[var(--orbit-accent)] hover:text-[var(--orbit-dark)] transition-all duration-300"
              >
                Explore Solutions
              </motion.button>
            </Link>

            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-3 rounded-full bg-[var(--orbit-accent)] text-[var(--orbit-dark)] hover:bg-[var(--orbit-light)] hover:text-black transition-all duration-300"
              >
                Get in Touch
              </motion.button>
            </Link>
          </div>
        </section>

        {/* ==== SECTION 2: The Three Pillars ==== */}
        <section className="min-h-screen flex flex-col items-center justify-center py-24 bg-gradient-to-b from-[var(--orbit-dark)] to-[#020202] text-center px-6 md:px-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            The <span className="text-[var(--orbit-accent)]">Foundations</span>{" "}
            of Our Vision
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl">
            {[
              {
                title: "Human-Centered AI",
                text: "Empathy-driven intelligence that adapts to emotion and context, not just data.",
              },
              {
                title: "Quantum Precision",
                text: "Merging quantum computation with adaptive learning for problems beyond classical limits.",
              },
              {
                title: "Ethical Autonomy",
                text: "Building systems aligned with human values and transparent decision-making.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-[var(--orbit-accent)]/20 p-10 rounded-2xl backdrop-blur-xl hover:border-[var(--orbit-accent)]/50 hover:scale-[1.03] transition-all duration-500"
              >
                <h3 className="text-2xl font-semibold mb-4 text-[var(--orbit-accent)]">
                  {item.title}
                </h3>
                <p className="text-sm opacity-80 leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ==== SECTION 3: Future Vision Statement ==== */}
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 md:px-20 relative">
          <div className="absolute top-0 left-1/2 w-[800px] h-[800px] bg-[var(--orbit-accent)]/5 blur-[200px] -translate-x-1/2 -z-10" />

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold mb-8"
          >
            Building the{" "}
            <span className="text-[var(--orbit-accent)]">Quantum Future</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-4xl text-lg md:text-xl opacity-85 leading-relaxed"
          >
            Our journey isn’t about faster machines — it’s about deeper
            intelligence. OrbitCorp is designing systems that learn from
            emotion, operate with transparency, and evolve with purpose.
            <br />
            <span className="text-[var(--orbit-accent)]">
              The next generation of AI won’t just think — it will feel.
            </span>
          </motion.p>

          {/* Button to Research Page */}
          <Link href="/research">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="mt-12 px-8 py-3 rounded-full border border-[var(--orbit-accent)] text-[var(--orbit-accent)] hover:bg-[var(--orbit-accent)] hover:text-[var(--orbit-dark)] transition-all duration-300"
            >
              Learn About Our Research
            </motion.button>
          </Link>
        </section>
      </main>
    </PageTransition>
  );
}
