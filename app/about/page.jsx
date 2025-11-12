"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageTransition from "@/components/PageTransition";
gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  useEffect(() => {
    gsap.to("body", {
      backgroundColor: "#000000",
      scrollTrigger: {
        trigger: ".about-root",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });
  }, []);

  return (
    <PageTransition>
      <main className="about-root relative bg-black text-[var(--orbit-light)] overflow-hidden">
        {/* === Background Glows === */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-[15%] left-[25%] w-[600px] h-[600px] bg-[var(--orbit-accent)]/10 rounded-full blur-[200px]" />
          <div className="absolute bottom-[5%] right-[10%] w-[500px] h-[500px] bg-[var(--orbit-accent)]/10 rounded-full blur-[180px]" />
        </div>

        {/* === Hero Section === */}
        <section className="min-h-[70vh] flex flex-col justify-center items-center text-center px-8 md:px-16">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-7xl font-bold mb-6"
          >
            About <span className="text-[var(--orbit-accent)]">OrbitCorp</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="max-w-3xl text-lg md:text-xl opacity-80 leading-relaxed"
          >
            We are a multidisciplinary collective of scientists, designers, and
            engineers shaping a future where quantum systems and human intuition
            merge into a single continuum of intelligence.
          </motion.p>
        </section>

        {/* === Mission / Vision Section === */}
        <section className="py-24 px-8 md:px-20 max-w-6xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-10"
          >
            Our <span className="text-[var(--orbit-accent)]">Mission</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-lg opacity-80 leading-relaxed"
          >
            OrbitCorp’s mission is to transcend traditional computation. By
            integrating quantum logic, neural inference, and emotional
            reasoning, we aim to create intelligent frameworks that understand —
            not just calculate.
          </motion.p>
        </section>

        {/* === Core Values Section === */}
        <section className="py-24 px-8 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              title: "Innovation Through Integrity",
              text: "We explore without compromise — every discovery aligns with our ethics and vision for a humane technological future.",
            },
            {
              title: "Human-Centric Intelligence",
              text: "Our systems are built to amplify human creativity, intuition, and emotional resonance — not replace them.",
            },
            {
              title: "Beyond the Possible",
              text: "We operate at the frontier of quantum computing, neural networks, and adaptive cognition to redefine what’s achievable.",
            },
          ].map((value, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-[var(--orbit-accent)]/20 rounded-2xl p-8 backdrop-blur-xl shadow-[0_0_40px_rgba(0,255,255,0.05)] hover:border-[var(--orbit-accent)]/50 transition-all"
            >
              <h3 className="text-2xl font-semibold text-[var(--orbit-accent)] mb-3">
                {value.title}
              </h3>
              <p className="opacity-80">{value.text}</p>
            </motion.div>
          ))}
        </section>

        {/* === Journey / Timeline === */}
        <section className="py-24 px-8 md:px-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-16"
          >
            Our <span className="text-[var(--orbit-accent)]">Journey</span>
          </motion.h2>

          <div className="flex flex-col gap-10 max-w-4xl mx-auto border-l border-[var(--orbit-accent)]/30 pl-8">
            {[
              {
                year: "2020",
                event:
                  "OrbitCorp founded — vision for quantum-human AI established.",
              },
              {
                year: "2022",
                event: "Prototype of cognitive AI core successfully deployed.",
              },
              {
                year: "2023",
                event:
                  "Quantum inference module integrated for real-time adaptability.",
              },
              {
                year: "2025",
                event:
                  "Orbit Intelligence Framework v2 launched with multi-agent architecture.",
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <span className="absolute -left-[13px] top-[8px] w-4 h-4 rounded-full bg-[var(--orbit-accent)]"></span>
                <h4 className="text-xl font-semibold text-[var(--orbit-accent)] mb-2">
                  {step.year}
                </h4>
                <p className="opacity-80">{step.event}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* === Call to Action === */}
        <section className="py-32 text-center flex flex-col items-center justify-center px-8 md:px-20">
          <motion.h3
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Join the <span className="text-[var(--orbit-accent)]">Orbit</span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="max-w-2xl text-lg opacity-80 mb-10"
          >
            We’re seeking dreamers, researchers, and builders who want to shape
            the next chapter of intelligence — together.
          </motion.p>

          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-3 rounded-full border border-[var(--orbit-accent)] text-[var(--orbit-accent)] hover:bg-[var(--orbit-accent)] hover:text-[var(--orbit-dark)] transition-all duration-300"
          >
            Get in Touch
          </motion.a>
        </section>
      </main>
    </PageTransition>
  );
}
