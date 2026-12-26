"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface AmbientBackdropProps {
  variant?: "hero" | "section" | "cta";
  className?: string;
}

/**
 * Subtle tech-related parallax geometry + slow morphing glass-compatible light shapes.
 * Purely decorative (aria-hidden, pointer-events-none) and honors prefers-reduced-motion.
 */
export function AmbientBackdrop({
  variant = "section",
  className = "",
}: AmbientBackdropProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 26,
    mass: 0.5,
  });

  const ySlow = useTransform(smooth, [0, 1], [-24, 24]);
  const yMid = useTransform(smooth, [0, 1], [32, -32]);
  const yFast = useTransform(smooth, [0, 1], [54, -54]);
  const rotateArc = useTransform(smooth, [0, 1], [-8, 10]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
    >
      {/* Subtle architectural blueprint dot grid moving at slow parallax depth */}
      <motion.div
        style={prefersReduced ? undefined : { y: ySlow }}
        className="tech-grid-pattern absolute -inset-y-16 inset-x-0 opacity-50"
      />

      {/* Organic Morphing Shape A — Translucent Brand Blue Tint */}
      <motion.div
        style={prefersReduced ? undefined : { y: yMid }}
        className={`morph-blob-a absolute blur-3xl ${
          variant === "hero"
            ? "-left-24 top-6 h-[420px] w-[420px] bg-[#216cd8]/12 sm:h-[540px] sm:w-[540px]"
            : variant === "cta"
              ? "left-1/4 -top-20 h-[340px] w-[420px] bg-[#216cd8]/11"
              : "-right-24 top-1/4 h-[340px] w-[360px] bg-[#216cd8]/9"
        }`}
      />

      {/* Organic Morphing Shape B — Muted Warm Sage Light Field */}
      <motion.div
        style={prefersReduced ? undefined : { y: yFast }}
        className={`morph-blob-b absolute blur-3xl ${
          variant === "hero"
            ? "-right-28 bottom-4 h-[380px] w-[440px] bg-[#9ec1a3]/30 sm:h-[500px] sm:w-[540px]"
            : "-left-24 bottom-0 h-[300px] w-[360px] bg-[#b4d2b9]/24"
        }`}
      />

      {/* Delicate Tech Vector Rings & Circuit Nodes (Parallax Layer) */}
      <motion.svg
        viewBox="0 0 600 400"
        fill="none"
        style={prefersReduced ? undefined : { y: yMid, rotate: rotateArc }}
        className={`absolute text-[#216cd8]/22 ${
          variant === "hero"
            ? "right-[-6%] top-[4%] h-[360px] w-[540px] opacity-80 sm:h-[460px] sm:w-[680px]"
            : variant === "cta"
              ? "left-[-4%] bottom-[-12%] h-[280px] w-[420px] opacity-65"
              : "left-[-8%] top-[10%] h-[300px] w-[440px] opacity-55"
        }`}
      >
        <circle
          cx="300"
          cy="200"
          r="150"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle
          cx="300"
          cy="200"
          r="105"
          stroke="rgba(26,46,31,0.12)"
          strokeWidth="1"
        />
        <path
          d="M60 200 H195 M405 200 H540 M300 50 V95 M300 305 V350"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="195" cy="200" r="4" fill="#216cd8" fillOpacity="0.45" />
        <circle cx="405" cy="200" r="4" fill="#3AB07A" fillOpacity="0.55" />
        <circle cx="300" cy="95" r="3.5" fill="#216cd8" fillOpacity="0.4" />
        <circle cx="300" cy="305" r="3.5" fill="#216cd8" fillOpacity="0.4" />
      </motion.svg>
    </div>
  );
}
