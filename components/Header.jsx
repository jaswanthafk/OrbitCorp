"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [hovering, setHovering] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const logoRef = useRef(null);
  const navRef = useRef(null);
  const ctaRef = useRef(null);
  const navLinksRef = useRef(null);

  useEffect(() => {
    if (window.innerWidth < 768) return;

    const handleScroll = () => {
      const scrolled = window.scrollY > 60;
      setIsScrolled(scrolled);

      if (scrolled && !hovering) {
        // Collapse header on scroll
        gsap.to(navRef.current, {
          padding: "0.4rem 1rem",
          borderRadius: "10px",
          backgroundColor: "rgba(0,0,0,0.85)",
          boxShadow: "0 0 20px rgba(0,255,255,0.15)",
          duration: 0.4,
        });

        gsap.to(navLinksRef.current, {
          opacity: 0,
          y: -10,
          duration: 0.3,
          ease: "power2.out",
        });

        gsap.to(ctaRef.current, {
          opacity: 0,
          y: -8,
          duration: 0.3,
        });

        gsap.to(logoRef.current, {
          scale: 0.85,
          opacity: 1,
          duration: 0.3,
        });
      } else if (!scrolled) {
        // Expand header when back at top
        gsap.to(navRef.current, {
          padding: "1rem 3.6rem",
          borderRadius: "20px",
          backgroundColor: "rgba(8,14,30,0.85)",
          boxShadow: "0 0 25px rgba(0,255,255,0.15)",
          duration: 0.4,
        });

        gsap.to(navLinksRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power2.out",
        });

        gsap.to(ctaRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.4,
        });

        gsap.to(logoRef.current, {
          scale: 1,
          opacity: 1,
          duration: 0.4,
        });
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hovering]);

  const handleEnter = () => {
    if (window.innerWidth < 768) return;
    setHovering(true);

    if (isScrolled) {
      // Expand when hovering even if scrolled
      gsap.to(navRef.current, {
        padding: "1rem 3.6rem",
        borderRadius: "20px",
        backgroundColor: "rgba(10, 18, 40, 0.95)",
        duration: 0.3,
      });
      gsap.to(navLinksRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.3,
      });
      gsap.to(ctaRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.3,
      });
    }
  };

  const handleLeave = () => {
    if (window.innerWidth < 768) return;
    setHovering(false);

    if (isScrolled) {
      gsap.to(navLinksRef.current, {
        opacity: 0,
        y: -10,
        duration: 0.3,
      });
      gsap.to(ctaRef.current, {
        opacity: 0,
        y: -8,
        duration: 0.3,
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-10 py-5 bg-transparent pointer-events-none">
      {/* LOGO */}
      <Link
        href="/"
        ref={logoRef}
        className="pointer-events-auto flex items-center transition-transform duration-300"
      >
        <Image
          src="/logo.jpg"
          alt="OrbitCorp"
          width={100}
          height={10}
          className="hidden md:block"
        />
        <Image
          src="/logo-mobile.jpg"
          alt="OrbitCorp"
          width={40}
          height={40}
          className="md:hidden"
        />
      </Link>

      {/* DESKTOP NAV */}
      <nav
        ref={navRef}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        className="hidden md:flex pointer-events-auto items-center bg-[#000] backdrop-blur-xl border border-[#fff]/20 rounded-[22px] px-14 py-5 transition-all duration-300 shadow-[0_0_25px_rgba(0,255,255,0.15)]"
      >
        <div
          ref={navLinksRef}
          className="nav-links flex items-center gap-8 text-[var(--orbit-light)]/80 transition-all duration-300 opacity-100"
        >
          <Link
            href="/"
            className="hover:text-[var(--orbit-accent)] transition"
          >
            Home
          </Link>
          <Link
            href="/vision"
            className="hover:text-[var(--orbit-accent)] transition"
          >
            Vision
          </Link>
          <Link
            href="/solution"
            className="hover:text-[var(--orbit-accent)] transition"
          >
            Solution
          </Link>
          <Link
            href="/features"
            className="hover:text-[var(--orbit-accent)] transition"
          >
            Features
          </Link>
          <Link
            href="/contact"
            className="hover:text-[var(--orbit-accent)] transition"
          >
            Contact
          </Link>
        </div>
      </nav>

      {/* CTA DESKTOP */}
      <Link
        href="/contact"
        ref={ctaRef}
        className="hidden md:block pointer-events-auto px-5 py-2 rounded-full text-sm font-medium
          backdrop-blur-xl border border-[var(--orbit-accent)]/40 text-[var(--orbit-accent)]
          hover:bg-[var(--orbit-accent)] hover:text-[var(--orbit-dark)] hover:shadow-[0_0_20px_rgba(0,255,255,0.35)]
          transition-all duration-300"
      >
        Get in Touch
      </Link>

      {/* MOBILE MENU BUTTON */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="pointer-events-auto md:hidden p-2 text-[var(--orbit-accent)]"
      >
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* MOBILE MENU OVERLAY */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#000000] backdrop-blur-xl border-t border-[var(--orbit-accent)]/20 shadow-[0_0_30px_rgba(0,255,255,0.15)] flex flex-col items-center py-8 gap-6 text-[var(--orbit-light)]/90 md:hidden pointer-events-auto">
          {["Home", "Vision", "Solution", "Features", "Contact"].map(
            (item, i) => (
              <Link
                key={i}
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="hover:text-[var(--orbit-accent)] transition"
              >
                {item}
              </Link>
            )
          )}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 px-6 py-2 rounded-full font-medium text-[var(--orbit-dark)] bg-[var(--orbit-accent)] hover:shadow-[0_0_25px_rgba(0,255,255,0.6)] transition"
          >
            Get in Touch
          </Link>
        </div>
      )}
    </header>
  );
}
