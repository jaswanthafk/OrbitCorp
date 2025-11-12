"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import PageTransition from "@/components/PageTransition";

gsap.registerPlugin(ScrollTrigger);

export default function FeaturesPage() {
  useEffect(() => {
    // === Background Scroll Color Change ===
    gsap.to("body", {
      backgroundColor: "#000000",
      scrollTrigger: {
        trigger: ".features-root",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });

    // === 3D Parallax Glow Effect ===
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2; // -1 to 1
      const y = (e.clientY / innerHeight - 0.5) * 2;

      gsap.to(".glow-orb", {
        x: x * 60,
        y: y * 60,
        duration: 1.5,
        ease: "power2.out",
      });

      gsap.to(".parallax-card", {
        rotateY: x * 6,
        rotateX: -y * 6,
        transformPerspective: 800,
        transformOrigin: "center",
        duration: 1.5,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <PageTransition>
      {" "}
      <main className="features-root relative bg-black text-[var(--orbit-light)] overflow-hidden">
        {/* === FLOATING BACKGROUND GLOWS === */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="glow-orb absolute top-[10%] left-[20%] w-[400px] h-[400px] bg-[var(--orbit-accent)]/10 rounded-full blur-[180px]" />
          <div className="glow-orb absolute bottom-[10%] right-[15%] w-[500px] h-[500px] bg-[var(--orbit-accent)]/10 rounded-full blur-[200px]" />
        </div>

        {/* ==== HERO ==== */}
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-8 md:px-20">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-7xl font-bold mb-6"
          >
            Our <span className="text-[var(--orbit-accent)]">Features</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="max-w-3xl text-lg md:text-xl opacity-80 leading-relaxed"
          >
            Every OrbitCorp solution is engineered for awareness, performance,
            and emotion. Our features bring together the precision of quantum
            computing with human-like adaptability.
          </motion.p>
        </section>

        {/* ==== FEATURES GRID ==== */}
        <section className="min-h-screen flex flex-col items-center justify-center py-24 px-8 md:px-16 bg-gradient-to-b from-black to-[#020202]">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-16 text-center"
          >
            Core{" "}
            <span className="text-[var(--orbit-accent)]">Capabilities</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl w-full perspective-[1000px]">
            {[
              {
                title: "Quantum-AI Fusion",
                desc: "Merging quantum reasoning with adaptive neural processing for accelerated problem-solving.",
              },
              {
                title: "Emotion Mapping",
                desc: "Understands tone, sentiment, and intent to adjust responses dynamically in real-time.",
              },
              {
                title: "Predictive Visualization",
                desc: "Transforms data into interactive visual models with fluid quantum projections.",
              },
              {
                title: "Secure Quantum Cloud",
                desc: "Post-quantum encrypted computation ensures data remains unbreachable and decentralized.",
              },
              {
                title: "Neural Sync Engine",
                desc: "Synchronizes distributed nodes globally for self-learning systems that evolve continuously.",
              },
              {
                title: "Self-Optimizing Systems",
                desc: "Adaptive algorithms that autonomously fine-tune for peak efficiency and accuracy.",
              },
            ].map((feat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="parallax-card p-10 bg-white/5 border border-[var(--orbit-accent)]/20 rounded-2xl backdrop-blur-xl hover:border-[var(--orbit-accent)]/40 hover:scale-[1.03] transition-all duration-500 shadow-[0_0_30px_rgba(0,255,255,0.15)]"
              >
                <h3 className="text-2xl font-semibold mb-4 text-[var(--orbit-accent)]">
                  {feat.title}
                </h3>
                <p className="text-sm opacity-80 leading-relaxed">
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ==== SCROLL GRADIENT TECH SECTION ==== */}
        <section className="min-h-screen flex flex-col md:flex-row items-center justify-between gap-12 px-8 md:px-20 py-32 relative overflow-hidden">
          {/* Animated background gradient */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[rgba(0,255,255,0.03)] to-[rgba(0,0,0,1)] transition-all duration-700" />

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Powered by{" "}
              <span className="text-[var(--orbit-accent)]">Depth</span> and{" "}
              <span className="text-[var(--orbit-accent)]">Precision</span>
            </h2>
            <p className="text-base md:text-lg opacity-80 leading-relaxed mb-8">
              The OrbitCore™ engine enables continuous data adaptation,
              producing scalable intelligence layers. Every interaction refines
              perception, awareness, and logic.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="mt-6 px-8 py-3 rounded-full border border-[var(--orbit-accent)] text-[var(--orbit-accent)] hover:bg-[var(--orbit-accent)] hover:text-[var(--orbit-dark)] transition-all duration-300"
              >
                Request Access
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
            <div className="glow-orb absolute top-0 left-0 w-[400px] h-[400px] bg-[var(--orbit-accent)]/10 blur-[120px]" />
            <div className="absolute inset-0 flex items-center justify-center text-[var(--orbit-accent)] font-semibold text-2xl md:text-3xl">
              Quantum Layer
            </div>
          </motion.div>
        </section>

        {/* ==== CTA ==== */}
        <section className="min-h-[50vh] flex flex-col items-center justify-center text-center px-8 md:px-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Experience{" "}
            <span className="text-[var(--orbit-accent)]">
              Adaptive Intelligence
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-2xl text-lg opacity-75 mb-10"
          >
            OrbitCorp systems evolve with every interaction. Connect with our
            engineers and learn how we can redefine intelligence together.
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
            <Link href="/solution">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 rounded-full bg-[var(--orbit-accent)] text-[var(--orbit-dark)] hover:bg-[var(--orbit-light)] hover:text-black transition-all duration-300"
              >
                View Solutions
              </motion.button>
            </Link>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
