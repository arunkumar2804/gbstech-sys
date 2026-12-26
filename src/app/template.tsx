"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_GLASS } from "@/components/motion/primitives";

/**
 * Smooth App Router route transition applied automatically across page navigations.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: EASE_GLASS }}
    >
      {children}
    </motion.div>
  );
}
