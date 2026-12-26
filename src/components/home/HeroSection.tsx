"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { HOME_CONTENT } from "@/data/site-content";
import { getGsap } from "@/lib/gsap";
import { EASE_GLASS } from "@/components/motion/primitives";
import { AmbientBackdrop } from "@/components/motion/AmbientBackdrop";
import { SplitWordsReveal } from "@/components/motion/ScrollText";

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
  const prefersReduced = useReducedMotion();
  const { hero, technologyExpertise } = HOME_CONTENT;
  const images = hero.galleryImages;
  const count = images.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [userNavigated, setUserNavigated] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.to(".gsap-hero-intro", {
          y: -72,
          opacity: 0.65,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });

        gsap.to(".gsap-hero-lead", {
          x: -70,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: 0.75,
          },
        });

        gsap.to(".gsap-hero-italic", {
          x: 70,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: 0.75,
          },
        });

        gsap.to(".gsap-hero-carousel", {
          y: 54,
          scale: 0.93,
          rotateX: 8,
          transformPerspective: 1200,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: 0.85,
          },
        });

        gsap.fromTo(
          ".gsap-hero-chip-left",
          { y: 24, x: -16, rotate: -3 },
          {
            y: -120,
            x: 28,
            rotate: 4,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom top",
              scrub: 0.65,
            },
          }
        );

        gsap.fromTo(
          ".gsap-hero-chip-right",
          { y: -12, x: 18, rotate: 3 },
          {
            y: 110,
            x: -28,
            rotate: -4,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom top",
              scrub: 0.85,
            },
          }
        );
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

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
    <section
      ref={sectionRef}
      className="relative w-full overflow-x-clip px-4 pb-10 pt-10 sm:px-8 sm:pb-14 sm:pt-14 lg:px-12 lg:pt-16 xl:px-16 2xl:px-20"
    >
      <AmbientBackdrop variant="hero" />

      {/* Subtle Floating GSAP Parallax Accent Chips (Desktop Only) */}
      <div
        aria-hidden="true"
        className="gsap-hero-chip-left pointer-events-none absolute left-[4%] top-[24%] z-20 hidden rounded-2xl border border-white/80 bg-white/55 px-4 py-2.5 shadow-[0_12px_28px_rgba(26,46,31,0.08)] backdrop-blur-md xl:block"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-accent">
          Since 2012
        </p>
        <p className="font-serif-display text-sm text-ink-primary">
          Palatine, IL · Global
        </p>
      </div>

      <div
        aria-hidden="true"
        className="gsap-hero-chip-right pointer-events-none absolute right-[4%] top-[20%] z-20 hidden rounded-2xl border border-white/80 bg-white/55 px-4 py-2.5 shadow-[0_12px_28px_rgba(26,46,31,0.08)] backdrop-blur-md xl:block"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-accent">
          Core Stack
        </p>
        <p className="font-serif-display text-sm text-ink-primary">
          Cloud · SAP · DevOps
        </p>
      </div>

      {/* Centered Editorial Intro (Jimo Layout) wrapped for GSAP Scroll Parallax */}
      <div className="gsap-hero-intro will-change-transform">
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

        <h1 className="mt-5 font-serif-display text-[clamp(42px,5.8vw,74px)] leading-[1.03] tracking-[-0.025em] text-ink-primary">
          <span className="gsap-hero-lead block will-change-transform">
            <SplitWordsReveal text={hero.headlineLead} delay={0.05} />
          </span>
          <span className="gsap-hero-italic block text-accent will-change-transform">
            <SplitWordsReveal text={hero.headlineItalic} italic delay={0.28} />
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-[56ch] text-[15.5px] leading-[1.72] text-ink-muted sm:text-[17px]">
          {hero.subtitle}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <Link href="/services" className="btn-primary">
            <span>{hero.primaryCta}</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>

          <Link href="/contact-us" className="btn-ghost">
            {hero.secondaryCta}
          </Link>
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
      </div>

      {/* Creative Horizontal Fanned Image Stack Carousel wrapped for GSAP Scroll Depth */}
      <div className="gsap-hero-carousel will-change-transform">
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
          className="relative flex h-[clamp(270px,42vw,470px)] w-full cursor-grab items-center justify-center overflow-hidden py-4 select-none active:cursor-grabbing"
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
                className={`absolute aspect-square w-[clamp(230px,36vw,420px)] overflow-hidden rounded-[26px] p-1.5 backdrop-blur-md transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent ${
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
                    sizes="(max-width: 640px) 230px, (max-width: 1024px) 36vw, 420px"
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
      </div>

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
