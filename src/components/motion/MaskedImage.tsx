"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_GLASS } from "@/components/motion/primitives";

interface MaskedImageProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  containerClassName?: string;
  imageClassName?: string;
  delay?: number;
  direction?: "up" | "center" | "left";
}

/**
 * Scroll-triggered rounded clip-path curtain reveal for editorial photography.
 */
export function MaskedImage({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
  containerClassName = "",
  imageClassName = "",
  delay = 0,
  direction = "up",
}: MaskedImageProps) {
  const prefersReduced = useReducedMotion();

  const initialClip =
    direction === "center"
      ? "inset(14% 14% 14% 14% round 22px)"
      : direction === "left"
        ? "inset(0% 18% 0% 0% round 18px)"
        : "inset(16% 0% 0% 0% round 18px)";

  if (prefersReduced) {
    return (
      <div className={`relative overflow-hidden ${containerClassName} ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`object-cover object-center ${imageClassName}`}
        />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ clipPath: initialClip, opacity: 0.7 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 16px)", opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.78, delay, ease: EASE_GLASS }}
      className={`group relative overflow-hidden ${containerClassName} ${className}`}
    >
      <motion.div
        initial={{ scale: 1.07 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, delay, ease: EASE_GLASS }}
        className="relative h-full w-full"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04] ${imageClassName}`}
        />
      </motion.div>
    </motion.div>
  );
}
