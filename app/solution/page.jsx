"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import PageTransition from "@/components/PageTransition";

gsap.registerPlugin(ScrollTrigger);

export default function SolutionPage() {
  useEffect(() => {
    gsap.to("body", {
      backgroundColor: "#000000",
      scrollTrigger: {
        trigger: ".solution-root",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });
  }, []);

  return (
    <PageTransition>
      {" "}
      <main className="solution-root relative bg-black text-[var(--orbit-light)] overflow-hidden">
        {/* ==== HERO SECTION ==== */}
        <section className="min-h-screen flex flex-col items-center justify-center px-6 md:px-20 text-center relative">
          {/* Background Glow */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/2 w-[700px] h-[700px] bg-[var(--orbit-accent)]/10 blur-[200px] -translate-x-1/2 -translate-y-1/2" />
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-7xl font-bold mb-8"
          >
            Our <span className="text-[var(--orbit-accent)]">Solutions</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="max-w-3xl text-lg md:text-xl opacity-80 leading-relaxed"
          >
            OrbitCorp delivers the power of quantum intelligence to enterprises,
            researchers, and creators — turning complexity into clarity through
            data, autonomy, and emotion-aware systems.
          </motion.p>
        </section>

        {/* ==== SOLUTIONS GRID ==== */}
        <section className="min-h-screen flex flex-col items-center justify-center py-24 px-8 md:px-16 bg-gradient-to-b from-black to-[#020202]">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-16 text-center"
          >
            Empowering the{" "}
            <span className="text-[var(--orbit-accent)]">Quantum Age</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl w-full">
            {[
              {
                title: "OrbitAI Engine",
                desc: "Our next-gen AI platform built on hybrid quantum architecture. Real-time reasoning, prediction, and pattern recognition.",
                glow: "shadow-[0_0_40px_rgba(0,255,255,0.2)]",
              },
              {
                title: "NeuroSync Cloud",
                desc: "A distributed quantum network for autonomous model collaboration. Data stays private, intelligence gets global.",
                glow: "shadow-[0_0_40px_rgba(0,255,180,0.25)]",
              },
              {
                title: "Sentient UX",
                desc: "Emotion-aware interface layer for next-gen apps — responsive, adaptive, and deeply intuitive for human interaction.",
                glow: "shadow-[0_0_40px_rgba(0,255,255,0.15)]",
              },
            ].map((sol, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
                className={`p-10 bg-white/5 border border-[var(--orbit-accent)]/20 rounded-2xl backdrop-blur-xl hover:border-[var(--orbit-accent)]/40 hover:scale-[1.03] transition-all duration-500 ${sol.glow}`}
              >
                <h3 className="text-2xl font-semibold mb-4 text-[var(--orbit-accent)]">
                  {sol.title}
                </h3>
                <p className="text-sm opacity-80 leading-relaxed">{sol.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ==== TECH SECTION ==== */}
        <section className="min-h-screen flex flex-col md:flex-row items-center justify-between gap-12 px-8 md:px-20 py-32 relative">
          {/* Glow */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/3 w-[600px] h-[600px] bg-[var(--orbit-accent)]/10 blur-[180px]" />
          </div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Powered by{" "}
              <span className="text-[var(--orbit-accent)]">
                Quantum Intelligence
              </span>
            </h2>
            <p className="text-base md:text-lg opacity-80 leading-relaxed mb-8">
              Our architecture blends neural processing with quantum coherence,
              creating models that don’t just compute — they *understand*.
              OrbitCorp’s proprietary system adapts to uncertainty, emotion, and
              intent — evolving with every interaction.
            </p>
            <Link href="/features">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="mt-6 px-8 py-3 rounded-full border border-[var(--orbit-accent)] text-[var(--orbit-accent)] hover:bg-[var(--orbit-accent)] hover:text-[var(--orbit-dark)] transition-all duration-300"
              >
                Explore Features
              </motion.button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="flex-1 flex justify-center relative"
          >
            <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full bg-[var(--orbit-accent)]/10 blur-[60px]" />
            <div className="absolute inset-0 flex items-center justify-center text-[var(--orbit-accent)] font-semibold text-2xl md:text-3xl">
              Quantum Core
            </div>
          </motion.div>
        </section>

        {/* ==== CTA SECTION ==== */}
        <section className="min-h-[50vh] flex flex-col items-center justify-center text-center px-8 md:px-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Ready to{" "}
            <span className="text-[var(--orbit-accent)]">
              Reimagine Intelligence?
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-2xl text-lg opacity-75 mb-10"
          >
            Join our mission to merge human creativity and quantum computation —
            shaping the next generation of intelligent systems.
          </motion.p>

          <div className="flex flex-col md:flex-row gap-6">
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 rounded-full border border-[var(--orbit-accent)] text-[var(--orbit-accent)] hover:bg-[var(--orbit-accent)] hover:text-[var(--orbit-dark)] transition-all duration-300"
              >
                Get in Touch
              </motion.button>
            </Link>
            <Link href="/features">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 rounded-full bg-[var(--orbit-accent)] text-[var(--orbit-dark)] hover:bg-[var(--orbit-light)] hover:text-black transition-all duration-300"
              >
                View Features
              </motion.button>
            </Link>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
