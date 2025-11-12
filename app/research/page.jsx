"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageTransition from "@/components/PageTransition";

gsap.registerPlugin(ScrollTrigger);

export default function ResearchPage() {
  useEffect(() => {
    // Fade background effect
    gsap.to("body", {
      backgroundColor: "#000000",
      scrollTrigger: {
        trigger: ".research-root",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });
  }, []);

  return (
    <PageTransition>
      {" "}
      <main className="research-root relative bg-black text-[var(--orbit-light)] overflow-hidden">
        {/* Background Gradient Circles */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-[15%] left-[20%] w-[500px] h-[500px] bg-[var(--orbit-accent)]/10 rounded-full blur-[180px]" />
          <div className="absolute bottom-[10%] right-[15%] w-[600px] h-[600px] bg-[var(--orbit-accent)]/10 rounded-full blur-[200px]" />
        </div>

        {/* Hero Section */}
        <section className="min-h-[70vh] flex flex-col justify-center items-center px-8 md:px-16 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-7xl font-bold mb-6"
          >
            OrbitCorp{" "}
            <span className="text-[var(--orbit-accent)]">Research</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="max-w-3xl text-lg md:text-xl opacity-80 leading-relaxed"
          >
            We explore the intersection of artificial intelligence, quantum
            computing, and human cognition to build systems that think, adapt,
            and evolve.
          </motion.p>
        </section>

        {/* Research Areas */}
        <section className="py-24 px-8 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              title: "Artificial Intelligence",
              desc: "Developing next-generation decision models that understand context, emotion, and strategic depth.",
            },
            {
              title: "Quantum Systems",
              desc: "Harnessing the computational density of quantum circuits to process uncertainty as insight.",
            },
            {
              title: "Human Interface",
              desc: "Designing cognitive symbiosis between human thought and machine inference for co-creative intelligence.",
            },
          ].map((area, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-[var(--orbit-accent)]/20 rounded-2xl p-8 backdrop-blur-xl shadow-[0_0_40px_rgba(0,255,255,0.05)] hover:border-[var(--orbit-accent)]/50 transition-all"
            >
              <h3 className="text-2xl font-semibold text-[var(--orbit-accent)] mb-3">
                {area.title}
              </h3>
              <p className="opacity-80">{area.desc}</p>
            </motion.div>
          ))}
        </section>

        {/* Featured Research Projects */}
        <section className="py-28 px-8 md:px-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-10"
          >
            Featured{" "}
            <span className="text-[var(--orbit-accent)]">Projects</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {[
              {
                name: "Project Helix",
                text: "Quantum neural encoder leveraging entangled states for cognitive parallelism.",
              },
              {
                name: "Project Lattice",
                text: "AI model co-training framework for emergent reasoning and pattern inference.",
              },
              {
                name: "Project Spectra",
                text: "Human sentiment integration system improving emotional understanding in agents.",
              },
              {
                name: "Project Polaris",
                text: "Autonomous adaptive strategy engine using multi-dimensional context recognition.",
              },
            ].map((proj, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-[var(--orbit-accent)]/20 rounded-2xl p-8 backdrop-blur-xl text-left hover:border-[var(--orbit-accent)]/50 transition-all"
              >
                <h3 className="text-xl font-semibold mb-3 text-[var(--orbit-accent)]">
                  {proj.name}
                </h3>
                <p className="opacity-80">{proj.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Call To Action */}
        <section className="py-24 flex flex-col items-center justify-center text-center px-8 md:px-20">
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Innovate with{" "}
            <span className="text-[var(--orbit-accent)]">
              OrbitCorp Research
            </span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="max-w-2xl text-lg opacity-80 mb-10"
          >
            Join our network of innovators, engineers, and thinkers redefining
            intelligence beyond computation.
          </motion.p>

          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-3 rounded-full border border-[var(--orbit-accent)] text-[var(--orbit-accent)] hover:bg-[var(--orbit-accent)] hover:text-[var(--orbit-dark)] transition-all duration-300"
          >
            Collaborate With Us
          </motion.a>
        </section>
      </main>
    </PageTransition>
  );
}
