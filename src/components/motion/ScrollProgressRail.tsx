"use client";

import React from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/**
 * Hairline scroll progress indicator nestled under the floating pill navigation.
 */
export function ScrollProgressRail() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none mx-auto mt-1 h-[2px] w-[calc(100%-3rem)] overflow-hidden rounded-full bg-ink-primary/6"
    >
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="h-full w-full bg-gradient-to-r from-[#216cd8]/60 via-[#216cd8] to-[#3ab07a]"
      />
    </div>
  );
}
