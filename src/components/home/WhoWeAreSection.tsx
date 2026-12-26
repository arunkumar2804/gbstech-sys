"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HOME_CONTENT } from "@/data/site-content";
import { EASE_GLASS } from "@/components/motion/primitives";
import { AmbientBackdrop } from "@/components/motion/AmbientBackdrop";

const STORY_CHAPTERS = [
  {
    index: "01",
    eyebrow: "Since 2012 · People & Advisory",
    title: "Built around clarity, not hype.",
    body: HOME_CONTENT.whoWeAre.paragraphs[0],
    imageSrc: "/images/hero-consulting.jpg",
    imageAlt: "GBS Tech advisors partnering with business leaders in a sunlit office",
    badge: "Advisory First",
  },
  {
    index: "02",
    eyebrow: "Cloud & DevOps Modernization",
    title: "Agile platforms engineered to scale.",
    body: HOME_CONTENT.whoWeAre.paragraphs[1],
    imageSrc: "/images/service-cloud.jpg",
    imageAlt: "Hand holding a glowing glass cloud representing scalable cloud infrastructure",
    badge: "AWS · Azure · CI/CD",
  },
  {
    index: "03",
    eyebrow: "Enterprise Systems & Security",
    title: "Connected, resilient digital foundations.",
    body: HOME_CONTENT.whoWeAre.paragraphs[2],
    imageSrc: "/images/ref-hero-backdrop.jpg",
    imageAlt: "Digital cloud, database, security, and analytics dashboard representing enterprise systems",
    badge: "SAP S/4HANA · Security",
  },
  {
    index: "04",
    eyebrow: "Long-Term Partnership",
    title: "Specialized teams aligned with your goals.",
    body: "From Palatine, Illinois to global delivery hubs, our consultants and engineers integrate seamlessly alongside your leadership to move complex programs forward with confidence.",
    imageSrc: "/images/service-team.jpg",
    imageAlt: "GBS Tech engineering and consulting team collaborating around a laptop",
    badge: "Palatine, IL · Global",
  },
] as const;

/**
 * Scroll-Storytelling Section: Sticky transforming visual stage on desktop driven by scroll
 * progress, paired with clean stacked cards on mobile and full reduced-motion support.
 */
export function WhoWeAreSection() {
  const { whoWeAre } = HOME_CONTENT;
  const prefersReduced = useReducedMotion();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      STORY_CHAPTERS.length - 1,
      Math.max(0, Math.floor(latest * STORY_CHAPTERS.length))
    );
    if (idx !== activeChapter) {
      setActiveChapter(idx);
    }
  });

  const current = STORY_CHAPTERS[activeChapter] ?? STORY_CHAPTERS[0];

  return (
    <section className="relative w-full overflow-x-clip px-4 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-16 2xl:px-20">
      <AmbientBackdrop variant="section" />

      {/* Desktop Pinned Scroll-Storytelling Stage */}
      <div
        ref={scrollContainerRef}
        className="relative hidden lg:block"
        style={{ height: prefersReduced ? "auto" : "260vh" }}
      >
        <div
          className={`${
            prefersReduced ? "relative" : "sticky top-[104px]"
          } glass-mid rounded-[30px] p-10 xl:p-14`}
        >
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Narrative Rail + Transforming Story Beat */}
            <div className="space-y-6 lg:col-span-5">
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                  {whoWeAre.eyebrow}
                </p>
                <h2 className="font-serif-display text-[clamp(30px,3.2vw,46px)] leading-[1.1] tracking-[-0.02em] text-ink-primary">
                  {whoWeAre.headingLead}{" "}
                  <em className="italic">{whoWeAre.headingItalic}</em>
                </h2>
              </div>

              <div className="relative flex gap-6 pt-2">
                {/* Vertical Animated Progress Track */}
                <div
                  aria-hidden="true"
                  className="relative w-[3px] shrink-0 overflow-hidden rounded-full bg-ink-primary/10"
                >
                  <motion.div
                    style={
                      prefersReduced
                        ? { height: "100%" }
                        : { scaleY: smoothProgress, transformOrigin: "50% 0%" }
                    }
                    className="h-full w-full rounded-full bg-gradient-to-b from-[#216cd8] via-[#216cd8] to-[#3ab07a]"
                  />
                </div>

                {/* Chapter Indicators & Active Story Copy */}
                <div className="flex-1 space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {STORY_CHAPTERS.map((chap, idx) => {
                      const active = idx === activeChapter;
                      return (
                        <button
                          key={chap.index}
                          type="button"
                          onClick={() => setActiveChapter(idx)}
                          className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                            active
                              ? "bg-accent text-white shadow-sm"
                              : "bg-white/45 text-ink-muted hover:bg-white/75 hover:text-ink-primary"
                          }`}
                        >
                          {chap.index}
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.index}
                      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: EASE_GLASS }}
                      className="min-h-[175px] space-y-3"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                        {current.eyebrow}
                      </p>
                      <h3 className="font-serif-display text-[28px] leading-[1.18] text-ink-primary">
                        {current.title}
                      </h3>
                      <p className="max-w-[46ch] text-[15.5px] leading-[1.72] text-ink-secondary">
                        {current.body}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="pt-2">
                <Link href={whoWeAre.ctaHref} className="btn-accent-ghost">
                  <span>{whoWeAre.ctaLabel}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Pinned Visual Frame with Morphing Clip-Path Mask */}
            <div className="lg:col-span-7">
              <div className="glass-strong overflow-hidden rounded-[26px] p-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.imageSrc}
                      initial={
                        prefersReduced
                          ? false
                          : {
                              clipPath: "inset(10% 10% 10% 10% round 24px)",
                              scale: 1.06,
                              opacity: 0.5,
                            }
                      }
                      animate={{
                        clipPath: "inset(0% 0% 0% 0% round 18px)",
                        scale: 1,
                        opacity: 1,
                      }}
                      exit={
                        prefersReduced
                          ? undefined
                          : { opacity: 0.35, scale: 0.98 }
                      }
                      transition={{ duration: 0.55, ease: EASE_GLASS }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={current.imageSrc}
                        alt={current.imageAlt}
                        fill
                        sizes="55vw"
                        className="object-cover object-center"
                      />
                    </motion.div>
                  </AnimatePresence>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A2E1F]/60 via-transparent to-transparent"
                  />

                  <div className="glass-strong absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-[16px] px-5 py-3">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-accent">
                        Chapter {current.index} of 0{STORY_CHAPTERS.length}
                      </p>
                      <p className="font-serif-display text-lg text-ink-primary">
                        {current.title}
                      </p>
                    </div>
                    <span className="rounded-full bg-accent-tint px-3.5 py-1 text-xs font-semibold text-accent">
                      {current.badge}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Clean Stacked Layout */}
      <div className="glass-mid rounded-[26px] p-6 sm:p-8 lg:hidden">
        <div className="space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
            {whoWeAre.eyebrow}
          </p>
          <h2 className="font-serif-display text-[clamp(28px,5vw,38px)] leading-[1.12] tracking-[-0.02em] text-ink-primary">
            {whoWeAre.headingLead}{" "}
            <em className="italic">{whoWeAre.headingItalic}</em>
          </h2>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {STORY_CHAPTERS.map((chap) => (
            <article key={chap.index} className="glass-light overflow-hidden rounded-[18px] p-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px]">
                <Image
                  src={chap.imageSrc}
                  alt={chap.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="space-y-1.5 px-1 pt-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-accent">
                  {chap.index} · {chap.badge}
                </p>
                <h3 className="font-serif-display text-xl text-ink-primary">
                  {chap.title}
                </h3>
                <p className="text-xs leading-relaxed text-ink-secondary">
                  {chap.body}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6">
          <Link href={whoWeAre.ctaHref} className="btn-accent-ghost">
            <span>{whoWeAre.ctaLabel}</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
