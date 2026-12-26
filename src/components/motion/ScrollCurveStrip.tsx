"use client";

import React, { useId } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const CURVE_PATH =
  "M 1240 -40 C 1180 340, 180 320, 210 680 S 1230 1040, 1190 1400 S 190 1760, 230 2120 S 1220 2480, 1160 2840 S 260 3240, 460 3640";

/**
 * Full-document curvy ribbon strip that smoothly draws itself behind frosted glass
 * panels as the user scrolls down the page.
 */
export function ScrollCurveStrip() {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const ribbonGradId = `gbs-ribbon-${safeId}`;
  const coreGradId = `gbs-core-${safeId}`;

  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 24,
    restDelta: 0.001,
  });

  // Start slightly visible behind the hero fold, then draw down to 100% by page bottom.
  const pathLength = useTransform(smoothProgress, [0, 1], [0.1, 1]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 3600"
        fill="none"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id={ribbonGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#216cd8" stopOpacity="0.24" />
            <stop offset="35%" stopColor="#38bdf8" stopOpacity="0.18" />
            <stop offset="70%" stopColor="#216cd8" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#1a57b0" stopOpacity="0.2" />
          </linearGradient>

          <linearGradient id={coreGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#216cd8" stopOpacity="0.72" />
            <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#216cd8" stopOpacity="0.72" />
          </linearGradient>
        </defs>

        {/* Faint guide rail beneath the strip for subtle depth */}
        <path
          d={CURVE_PATH}
          stroke="rgba(26, 46, 31, 0.05)"
          strokeWidth="26"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        {/* Wide translucent ribbon strip */}
        <motion.path
          d={CURVE_PATH}
          stroke={`url(#${ribbonGradId})`}
          strokeWidth="36"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={prefersReduced ? undefined : { pathLength }}
        />

        {/* Crisp center core line riding along the curvy ribbon */}
        <motion.path
          d={CURVE_PATH}
          stroke={`url(#${coreGradId})`}
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={prefersReduced ? undefined : { pathLength }}
        />
      </svg>
    </div>
  );
}
