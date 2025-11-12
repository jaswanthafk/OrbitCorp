"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageTransition from "@/components/PageTransition";

gsap.registerPlugin(ScrollTrigger);

export default function ContactPage() {
  useEffect(() => {
    // Background transition effect
    gsap.to("body", {
      backgroundColor: "#000000",
      scrollTrigger: {
        trigger: ".contact-root",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });

    // Parallax glow movement
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;

      gsap.to(".contact-glow", {
        x: x * 80,
        y: y * 80,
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
      <main className="contact-root relative bg-black text-[var(--orbit-light)] overflow-hidden">
        {/* === Background Glows === */}
        <div className="absolute inset-0 -z-10">
          <div className="contact-glow absolute top-[20%] left-[25%] w-[400px] h-[400px] bg-[var(--orbit-accent)]/10 rounded-full blur-[180px]" />
          <div className="contact-glow absolute bottom-[10%] right-[15%] w-[500px] h-[500px] bg-[var(--orbit-accent)]/10 rounded-full blur-[200px]" />
        </div>

        {/* === Hero Section === */}
        <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-8 md:px-20">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-7xl font-bold mb-6"
          >
            Get in <span className="text-[var(--orbit-accent)]">Touch</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="max-w-2xl text-lg md:text-xl opacity-80 leading-relaxed"
          >
            Whether you’re an enterprise innovator, researcher, or creator —
            let’s collaborate to design the future of quantum intelligence.
          </motion.p>
        </section>

        {/* === Contact Form === */}
        <section className="flex flex-col md:flex-row items-start justify-center gap-16 px-8 md:px-20 py-20">
          {/* === Form === */}
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="flex-1 bg-white/5 border border-[var(--orbit-accent)]/20 rounded-2xl p-8 md:p-12 backdrop-blur-xl shadow-[0_0_30px_rgba(0,255,255,0.1)]"
          >
            <h2 className="text-3xl font-semibold mb-8 text-[var(--orbit-accent)]">
              Send a Message
            </h2>

            <div className="flex flex-col gap-6">
              <div>
                <label className="block mb-2 text-sm text-[var(--orbit-accent)]/80">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-lg bg-black/40 border border-[var(--orbit-accent)]/20 text-white focus:outline-none focus:border-[var(--orbit-accent)]/50 transition-all"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm text-[var(--orbit-accent)]/80">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-lg bg-black/40 border border-[var(--orbit-accent)]/20 text-white focus:outline-none focus:border-[var(--orbit-accent)]/50 transition-all"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm text-[var(--orbit-accent)]/80">
                  Message
                </label>
                <textarea
                  placeholder="Your message..."
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg bg-black/40 border border-[var(--orbit-accent)]/20 text-white focus:outline-none focus:border-[var(--orbit-accent)]/50 transition-all"
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="mt-6 w-full px-8 py-3 rounded-full border border-[var(--orbit-accent)] text-[var(--orbit-accent)] hover:bg-[var(--orbit-accent)] hover:text-[var(--orbit-dark)] transition-all duration-300"
              >
                Send Message
              </motion.button>
            </div>
          </motion.form>

          {/* === Contact Info === */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex-1 flex flex-col justify-center gap-8"
          >
            <h2 className="text-3xl font-semibold mb-4 text-[var(--orbit-accent)]">
              Contact Info
            </h2>

            <div className="space-y-6 text-base opacity-80">
              <div>
                <h3 className="text-[var(--orbit-accent)] font-medium mb-1">
                  Email
                </h3>
                <p>contact@orbitcorp.io</p>
              </div>

              <div>
                <h3 className="text-[var(--orbit-accent)] font-medium mb-1">
                  Headquarters
                </h3>
                <p>San Francisco, CA, USA</p>
              </div>

              <div>
                <h3 className="text-[var(--orbit-accent)] font-medium mb-1">
                  Social
                </h3>
                <div className="flex gap-6 mt-2">
                  {["LinkedIn", "Twitter", "GitHub"].map((s, i) => (
                    <motion.a
                      key={i}
                      href="#"
                      whileHover={{ scale: 1.15 }}
                      className="hover:text-[var(--orbit-accent)] transition"
                    >
                      {s}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* === CTA Footer === */}
        <section className="min-h-[40vh] flex flex-col items-center justify-center text-center px-8 md:px-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Let’s Build the{" "}
            <span className="text-[var(--orbit-accent)]">Future</span> Together
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="max-w-2xl text-lg opacity-75 mb-10"
          >
            Join the OrbitCorp initiative to merge quantum computing and
            emotional AI. Together, we redefine what intelligence means.
          </motion.p>
        </section>
      </main>
    </PageTransition>
  );
}
