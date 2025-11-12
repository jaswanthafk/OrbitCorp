"use client";

import { motion } from "framer-motion";
import { Brain, Cpu, Globe, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: <Brain className="w-10 h-10 text-[var(--orbit-accent)]" />,
    title: "Cognitive Intelligence",
    desc: "OrbitCorp’s AI perceives, reasons, and learns contextually — adapting in real time to user needs and intent.",
  },
  {
    icon: <Cpu className="w-10 h-10 text-[var(--orbit-accent)]" />,
    title: "Quantum Engine",
    desc: "Powered by hybrid classical–quantum computation, delivering exponential improvements in prediction and optimization.",
  },
  {
    icon: <Globe className="w-10 h-10 text-[var(--orbit-accent)]" />,
    title: "Unified Ecosystem",
    desc: "Seamlessly connects data, devices, and decisions — across every platform, intelligently and securely.",
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-[var(--orbit-accent)]" />,
    title: "Adaptive Security",
    desc: "OrbitCorp AI autonomously identifies threats and strengthens system resilience before risks emerge.",
  },
];

export default function Features() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center px-6 py-32 overflow-hidden bg-[#000000]">
      {/* Background accent glows */}
      <div className="absolute inset-0">
        <div className="absolute top-[25%] left-[20%] w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(0,255,255,0.1)_0%,transparent_80%)] blur-3xl opacity-60"></div>
        <div className="absolute bottom-[20%] right-[15%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(0,255,255,0.08)_0%,transparent_80%)] blur-3xl opacity-50"></div>
      </div>

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-5xl mx-auto mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Our <span className="text-[var(--orbit-accent)]">Capabilities</span>
        </h2>
        <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
          OrbitCorp combines advanced neural modeling with quantum computing to
          unlock new dimensions of intelligence, precision, and adaptability.
        </p>
      </motion.div>

      {/* Features Grid */}
      <div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="group p-8 rounded-2xl bg-white/[0.02] backdrop-blur-md border border-white/10 hover:border-[var(--orbit-accent)]/40 hover:shadow-[0_0_25px_rgba(0,255,255,0.25)] transition-all text-left"
          >
            <div className="mb-5 group-hover:scale-110 transition-transform duration-300">
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold text-[var(--orbit-accent)] mb-3">
              {feature.title}
            </h3>
            <p className="text-white/70 leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
