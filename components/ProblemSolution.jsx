"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ProblemSolution() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { backgroundColor: "#ffffff", color: "#000000" },
        {
          backgroundColor: "#000000",
          color: "#ffffff",
          scrollTrigger: {
            trigger: el,
            start: "top 80%", // when section enters viewport
            end: "bottom 30%",
            scrub: true, // sync with scroll
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative flex flex-col items-center justify-center text-center px-6 py-32 bg-[#000000] overflow-hidden">
      {/* Soft background circles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[40%] left-[20%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(0,255,255,0.1)_0%,transparent_80%)] blur-3xl opacity-60"></div>
        <div className="absolute top-[30%] right-[20%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(0,255,255,0.1)_0%,transparent_80%)] blur-3xl opacity-60"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative z-10 max-w-6xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">
          The <span className="text-[var(--orbit-accent)]">Problem</span> & Our{" "}
          <span className="text-[var(--orbit-accent)]">Solution</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10 text-left">
          {/* Problem Card */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl glass border border-[var(--orbit-accent)]/10 hover:shadow-[0_0_30px_rgba(0,255,255,0.15)] transition"
          >
            <h3 className="text-2xl font-semibold text-[var(--orbit-accent)] mb-4">
              The Problem
            </h3>
            <p className="text-white/80 leading-relaxed">
              Today’s AI tools are powerful but fragmented. Users jump between
              dashboards, apps, and datasets without a unifying intelligence.
              Data overload and decision fatigue are now bigger problems than
              data scarcity ever was.
            </p>
          </motion.div>

          {/* Solution Card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl glass border border-[var(--orbit-accent)]/10 hover:shadow-[0_0_30px_rgba(0,255,255,0.15)] transition"
          >
            <h3 className="text-2xl font-semibold text-[var(--orbit-accent)] mb-4">
              The Solution
            </h3>
            <p className="text-white/80 leading-relaxed">
              OrbitCorp integrates human context with quantum-scale processing —
              creating an AI layer that predicts, reasons, and adapts across
              your workflow. It’s not just automation; it’s understanding at
              scale.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
