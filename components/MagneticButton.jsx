"use client";
import { useRef } from "react";
import gsap from "gsap";

export default function MagneticButton({ children, href }) {
  const btn = useRef(null);

  const handleMove = (e) => {
    const x = e.nativeEvent.offsetX;
    const y = e.nativeEvent.offsetY;
    gsap.to(btn.current, {
      x: (x - btn.current.offsetWidth / 2) * 0.3,
      y: (y - btn.current.offsetHeight / 2) * 0.3,
      duration: 0.3,
    });
  };

  const handleLeave = () => {
    gsap.to(btn.current, { x: 0, y: 0, duration: 0.4, ease: "elastic.out(1, 0.3)" });
  };

  return (
    <a
      ref={btn}
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative inline-block px-8 py-3 rounded-full bg-[var(--orbit-accent)] text-[var(--orbit-dark)] font-semibold overflow-hidden hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] transition"
    >
      {children}
    </a>
  );
}
