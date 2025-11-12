"use client";

import { motion } from "framer-motion";

export default function Vision() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center px-6 py-32 bg-gradient-to-b from-[var(--orbit-light)] via-[#E9F8FF]/40 to-[var(--orbit-light)] overflow-hidden">
      {/* Subtle glow backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.08)_0%,transparent_80%)] blur-3xl"></div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative z-10 max-w-4xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-[var(--orbit-dark)] mb-8">
          Our <span className="text-[var(--orbit-accent)]">Vision</span>
        </h2>

        <p className="text-lg md:text-xl text-[var(--orbit-dark)]/80 leading-relaxed mb-10">
          We believe decision-making should be <span className="text-[var(--orbit-accent)] font-medium">effortless</span>, 
          <span className="text-[var(--orbit-accent)] font-medium"> precise</span>, and deeply 
          <span className="text-[var(--orbit-accent)] font-medium"> personal</span>.
          OrbitCorp is building the world’s first cross-platform quantum AI agent — redefining productivity
          and prediction through <span className="text-[var(--orbit-accent)] font-medium">quantum-enhanced autonomy</span>.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {[
            {
              title: "Emotionally Resonant",
              desc: "Technology that understands intent, adapts to emotion, and helps you think more clearly.",
            },
            {
              title: "Strategically Grounded",
              desc: "Built to empower both individuals and enterprises — aligning precision with productivity.",
            },
            {
              title: "Quantum Enhanced",
              desc: "Harnessing the computational depth of quantum systems to amplify AI decision-making power.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="p-6 glass rounded-2xl border border-[var(--orbit-accent)]/10 hover:glow transition"
            >
              <h3 className="text-xl font-semibold text-[var(--orbit-dark)] mb-2">
                {item.title}
              </h3>
              <p className="text-[var(--orbit-dark)]/70 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
