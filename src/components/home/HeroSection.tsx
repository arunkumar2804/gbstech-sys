"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { HOME_CONTENT } from "@/data/site-content";
import { useConsultationModal } from "@/components/providers/ConsultationContext";
import { EASE_GLASS } from "@/components/motion/primitives";

const STACK_SPRING = {
  type: "spring" as const,
  stiffness: 190,
  damping: 26,
  mass: 0.9,
};

/**
 * Centered Jimo-inspired Hero + Creative Horizontal Stacked Image Carousel (Images Only)
 * + Enterprise Technology Ecosystem Strip.
 */
export function HeroSection() {
  const { openConsultation } = useConsultationModal();
  const prefersReduced = useReducedMotion();
  const { hero, technologyExpertise } = HOME_CONTENT;
  const images = hero.galleryImages;
  const count = images.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [userNavigated, setUserNavigated] = useState(false);

  const stepTo = useCallback(
    (nextIdx: number, fromUser = true) => {
      const normalized = ((nextIdx % count) + count) % count;
      setActiveIndex(normalized);
      if (fromUser) {
        setUserNavigated(true);
      }
    },
    [count]
  );

  const handleNext = useCallback(
    (fromUser = true) => stepTo(activeIndex + 1, fromUser),
    [activeIndex, stepTo]
  );

  const handlePrev = useCallback(
    (fromUser = true) => stepTo(activeIndex - 1, fromUser),
    [activeIndex, stepTo]
  );

  useEffect(() => {
    if (prefersReduced || isPaused || isInteracting) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [prefersReduced, isPaused, isInteracting, count]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -36 || info.velocity.x < -250) {
      handleNext(true);
    } else if (info.offset.x > 36 || info.velocity.x > 250) {
      handlePrev(true);
    }
    setIsInteracting(false);
  };

  const handleCarouselKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext(true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev(true);
    }
  };

  const activeImage = images[activeIndex] ?? images[0];

  return (
    <section className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-14 lg:px-8 lg:pt-16">
      {/* Centered Editorial Intro (Jimo Layout) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE_GLASS }}
        className="mx-auto max-w-3xl text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/45 px-3.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
            {hero.eyebrow}
          </span>
        </div>

        <h1 className="mt-5 font-serif-display text-[clamp(40px,5.6vw,68px)] leading-[1.04] tracking-[-0.025em] text-ink-primary">
          {hero.headlineLead}{" "}
          <em className="italic">{hero.headlineItalic}</em>
        </h1>

        <p className="mx-auto mt-5 max-w-[56ch] text-[15.5px] leading-[1.72] text-ink-muted sm:text-[17px]">
          {hero.subtitle}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <Link href="/services" className="btn-primary">
            <span>{hero.primaryCta}</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => openConsultation()}
            className="btn-ghost"
          >
            {hero.secondaryCta}
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-ink-muted">
          <span>Founded 2012 · Palatine, IL</span>
          <span aria-hidden="true" className="text-ink-subtle">
            ·
          </span>
          <span>6 Core Practices</span>
          <span aria-hidden="true" className="text-ink-subtle">
            ·
          </span>
          <span>12+ Enterprise Ecosystems</span>
        </div>
      </motion.div>

      {/* Creative Horizontal Fanned Image Stack Carousel (Images Only) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.12, ease: EASE_GLASS }}
        className="mt-10 sm:mt-14"
        aria-roledescription="carousel"
        aria-label="GBS Tech Visual Showcase"
        role="region"
        onKeyDown={handleCarouselKeyDown}
        onMouseEnter={() => setIsInteracting(true)}
        onMouseLeave={() => setIsInteracting(false)}
        onFocusCapture={() => setIsInteracting(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsInteracting(false);
          }
        }}
      >
        <motion.div
          drag={prefersReduced ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          onDragStart={() => setIsInteracting(true)}
          onDragEnd={handleDragEnd}
          className="relative flex h-[clamp(260px,48vw,410px)] w-full cursor-grab items-center justify-center overflow-hidden py-4 select-none active:cursor-grabbing"
          style={{ touchAction: "pan-y" }}
        >
          {images.map((item, idx) => {
            let offset = idx - activeIndex;
            if (offset > count / 2) offset -= count;
            if (offset < -count / 2) offset += count;

            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const isVisible = absOffset <= 2;

            let xPercent = 0;
            let scale = 1;
            let rotate = 0;
            let opacity = 1;
            let zIndex = 40;

            if (absOffset === 1) {
              xPercent = offset * 64;
              scale = 0.87;
              rotate = offset * 3;
              opacity = 0.94;
              zIndex = 30;
            } else if (absOffset === 2) {
              xPercent = offset * 58;
              scale = 0.74;
              rotate = offset * 2.5;
              opacity = 0.74;
              zIndex = 20;
            } else if (absOffset >= 3) {
              xPercent = (offset > 0 ? 1 : -1) * 145;
              scale = 0.6;
              rotate = 0;
              opacity = 0;
              zIndex = 10;
            }

            return (
              <motion.button
                key={item.src}
                type="button"
                aria-label={
                  isVisible
                    ? `Show ${item.label} (${idx + 1} of ${count})`
                    : undefined
                }
                aria-hidden={!isVisible}
                tabIndex={isVisible ? 0 : -1}
                onClick={() => {
                  if (!isCenter) {
                    stepTo(idx, true);
                  } else {
                    handleNext(true);
                  }
                }}
                initial={false}
                animate={{
                  x: `${xPercent}%`,
                  scale,
                  rotate,
                  opacity,
                }}
                transition={
                  prefersReduced ? { duration: 0.01 } : STACK_SPRING
                }
                whileHover={
                  !prefersReduced && isVisible
                    ? { scale: isCenter ? 1.02 : scale + 0.03 }
                    : undefined
                }
                style={{ zIndex }}
                className={`absolute aspect-square w-[clamp(220px,42vw,360px)] overflow-hidden rounded-[26px] p-1.5 backdrop-blur-md transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent ${
                  isCenter
                    ? "border-2 border-white/90 bg-white/60 shadow-[0_24px_60px_rgba(26,46,31,0.18),inset_0_1px_0_rgba(255,255,255,0.95)]"
                    : "border border-white/70 bg-white/40 shadow-[0_14px_34px_rgba(26,46,31,0.1),inset_0_1px_0_rgba(255,255,255,0.85)]"
                } ${!isVisible ? "pointer-events-none" : "cursor-pointer"}`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[20px]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    draggable={false}
                    priority={absOffset <= 1}
                    sizes="(max-width: 640px) 220px, (max-width: 1024px) 42vw, 360px"
                    className="object-cover object-center"
                  />

                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#0D1A12]/70 via-[#0D1A12]/15 to-transparent transition-opacity duration-300 ${
                      isCenter ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <AnimatePresence>
                    {isCenter && (
                      <motion.div
                        key={`label-${item.label}`}
                        initial={
                          prefersReduced
                            ? false
                            : { opacity: 0, y: 18, scale: 0.9 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          prefersReduced
                            ? undefined
                            : { opacity: 0, y: 10, scale: 0.94 }
                        }
                        transition={{
                          type: "spring",
                          stiffness: 280,
                          damping: 22,
                          delay: 0.06,
                        }}
                        className="pointer-events-none absolute inset-x-3 bottom-3.5 flex justify-center sm:bottom-4"
                      >
                        <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/95 bg-white/88 px-4 py-2 shadow-[0_12px_30px_rgba(13,26,18,0.28),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-md sm:px-5 sm:py-2.5">
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 shrink-0 rounded-full bg-accent"
                          />
                          <span className="truncate font-serif-display text-[clamp(16px,2vw,22px)] italic leading-none tracking-[-0.01em] text-ink-primary">
                            {item.label}
                          </span>
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Minimal Glass Stack Navigation & Markers */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => handlePrev(true)}
            aria-label="Previous image"
            className="glass-strong inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-primary transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white/75"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          </button>

          <nav
            aria-label="Choose showcase image"
            className="glass-mid flex items-center gap-1 rounded-full px-2.5 py-1"
          >
            {images.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.src}
                  type="button"
                  aria-label={`Go to image ${idx + 1} of ${count}`}
                  aria-current={isCurrent ? "true" : undefined}
                  onClick={() => stepTo(idx, true)}
                  className="inline-flex h-7 min-w-7 cursor-pointer items-center justify-center rounded-full px-1"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2 rounded-full transition-all duration-200 ${
                      isCurrent
                        ? "w-6 bg-accent"
                        : "w-2 bg-ink-primary/25 hover:bg-ink-primary/45"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {!prefersReduced && (
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={
                isPaused
                  ? "Play image carousel"
                  : "Pause image carousel"
              }
              className="glass-mid inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium text-ink-primary transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white/65"
            >
              {isPaused ? (
                <>
                  <Play aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                  <span>Pause</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => handleNext(true)}
            aria-label="Next image"
            className="glass-strong inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-primary transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white/75"
          >
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        <p className="visually-hidden" role="status" aria-live="polite">
          {userNavigated
            ? `${activeImage.label}, image ${activeIndex + 1} of ${count}`
            : ""}
        </p>
      </motion.div>

      {/* Enterprise Ecosystem Trust Strip */}
      <div className="mt-10 text-center sm:mt-12">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
          Connected expertise across enterprise technology ecosystems
        </p>
        <ul className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {technologyExpertise.technologies.map((tech) => (
            <li
              key={tech}
              className="glass-light rounded-full px-3.5 py-1.5 text-xs font-medium text-ink-secondary"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
