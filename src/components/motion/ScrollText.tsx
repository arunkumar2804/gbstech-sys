"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { getGsap } from "@/lib/gsap";
import { EASE_GLASS } from "@/components/motion/primitives";

interface SplitWordsProps {
  text: string;
  className?: string;
  italic?: boolean;
  delay?: number;
}

/**
 * Masked word-by-word entrance animation flying up from behind clean overflow clips.
 */
export function SplitWordsReveal({
  text,
  className = "",
  italic = false,
  delay = 0,
}: SplitWordsProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");

  if (prefersReduced) {
    return (
      <span className={`${italic ? "italic" : ""} ${className}`}>{text}</span>
    );
  }

  return (
    <span className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom pb-[0.06em]"
        >
          <motion.span
            initial={{ y: "115%", rotate: 3, opacity: 0 }}
            animate={{ y: "0%", rotate: 0, opacity: 1 }}
            transition={{
              duration: 0.68,
              delay: delay + idx * 0.08,
              ease: EASE_GLASS,
            }}
            className={`inline-block origin-bottom-left ${italic ? "italic" : ""}`}
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Apple/Stripe-style word-by-word scroll illumination driven directly by GSAP ScrollTrigger.
 */
export function ScrollScrubHeadline({
  lead,
  italicText,
  className = "",
  dark = false,
}: {
  lead: string;
  italicText?: string;
  className?: string;
  dark?: boolean;
}) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const leadWords = lead.split(" ");
  const italicWords = italicText ? italicText.split(" ") : [];

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const spans = el.querySelectorAll<HTMLElement>(".scrub-word");
        gsap.fromTo(
          spans,
          { opacity: dark ? 0.25 : 0.2, y: 18, filter: "blur(3px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            stagger: 0.09,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              end: "top 38%",
              scrub: 0.55,
            },
          }
        );
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [dark]);

  return (
    <h2 ref={containerRef} className={`no-gsap-text ${className}`}>
      {leadWords.map((word, idx) => (
        <span
          key={`l-${word}-${idx}`}
          className="scrub-word inline-block will-change-transform"
        >
          {word}
          {"\u00A0"}
        </span>
      ))}
      {italicWords.map((word, idx) => (
        <em
          key={`i-${word}-${idx}`}
          className={`scrub-word inline-block italic will-change-transform ${
            dark ? "text-[#b8d4ff]" : "text-accent"
          }`}
        >
          {word}
          {idx < italicWords.length - 1 ? "\u00A0" : ""}
        </em>
      ))}
    </h2>
  );
}
