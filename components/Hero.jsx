"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-fade", {
        opacity: 0,
        y: 40,
        duration: 1.2,
        stagger: 0.25,
        ease: "power3.out",
      });

      gsap.to(".circle-glow", {
        y: "+=20",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        duration: 6,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[120vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-[#000000]"
    >
      {/* === Background Glows === */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="circle-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full bg-[radial-gradient(circle,rgba(0,255,255,0.2)_0%,transparent_70%)] blur-3xl opacity-70"></div>
        <div className="circle-glow absolute top-[20%] left-[10%] w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(0,255,255,0.1)_0%,transparent_80%)] blur-3xl opacity-50"></div>
        <div className="circle-glow absolute top-[35%] right-[15%] w-[450px] h-[450px] rounded-full bg-[radial-gradient(circle,rgba(138,255,255,0.08)_0%,transparent_80%)] blur-3xl opacity-60"></div>
      </div>

      {/* === Content === */}
      <div className="relative z-10 flex flex-col items-center justify-center max-w-4xl">
        <p className="hero-fade text-sm md:text-base uppercase tracking-[0.3em] text-[var(--orbit-accent)]/80 mb-6">
          Powering The Quantum Age of Intelligence
        </p>

        <h1 className="hero-fade text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
          AI with{" "}
          <span className="text-[var(--orbit-accent)] drop-shadow-[0_0_25px_rgba(0,255,255,0.6)]">
            Quantum Power
          </span>
        </h1>

        <p className="hero-fade text-lg md:text-xl text-white/70 max-w-2xl mb-12 leading-relaxed">
          One mind. Infinite capability. OrbitCorp is redefining productivity
          and prediction through quantum-enhanced autonomy — merging human
          insight with machine precision.
        </p>

        {/* CTA Buttons */}
        <div className="hero-fade flex gap-5 flex-wrap justify-center mb-24">
          <Link
            href="/contact"
            className="px-8 py-3 rounded-full font-semibold text-black bg-[var(--orbit-accent)] hover:shadow-[0_0_40px_rgba(0,255,255,0.7)] transition-all duration-300"
          >
            Get Started
          </Link>
          <Link
            href="/vision"
            className="px-8 py-3 rounded-full font-semibold text-[var(--orbit-accent)] border border-[var(--orbit-accent)] hover:bg-[var(--orbit-accent)] hover:text-black hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] transition-all duration-300"
          >
            Learn More
          </Link>
        </div>
      </div>

      {/* === Scroll Indicator === */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 flex flex-col items-center text-white/60"
      >
        <ChevronDown className="w-6 h-6 animate-bounce text-[var(--orbit-accent)]" />
        <span className="text-xs mt-1 tracking-widest uppercase">
          Scroll Down
        </span>
      </motion.div>
    </section>
  );
}
