"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useScrollColorTransition(ref, from = "#ffffff", to = "#000000") {
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { backgroundColor: from, color: from === "#000000" ? "#ffffff" : "#000000" },
        {
          backgroundColor: to,
          color: to === "#000000" ? "#ffffff" : "#000000",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",     // start transition when section enters
            end: "bottom 40%",    // finish halfway through section
            scrub: true,          // smooth scroll-sync
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [ref, from, to]);
}
