"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--orbit-dark)] text-[var(--orbit-light)] py-10 border-t border-[var(--orbit-accent)]/15">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo + tagline */}
        <div className="text-center md:text-left">
          <h2 className="text-xl font-semibold text-[var(--orbit-accent)]">OrbitCorp</h2>
          <p className="text-sm mt-1 opacity-75">
            AI with Quantum Power — One Mind, Infinite Capability
          </p>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-8 text-sm">
          <Link href="/" className="hover:text-[var(--orbit-accent)] transition">Home</Link>
          <Link href="/vision" className="hover:text-[var(--orbit-accent)] transition">Vision</Link>
          <Link href="/solution" className="hover:text-[var(--orbit-accent)] transition">Solution</Link>
          <Link href="/features" className="hover:text-[var(--orbit-accent)] transition">Features</Link>
          <Link href="/contact" className="hover:text-[var(--orbit-accent)] transition">Contact</Link>
        </div>

        {/* Copyright */}
        <p className="text-xs opacity-60 text-center md:text-right">
          © {new Date().getFullYear()} OrbitCorp. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
