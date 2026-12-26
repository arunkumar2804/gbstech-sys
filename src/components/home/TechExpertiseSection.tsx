"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HOME_CONTENT } from "@/data/site-content";
import { getGsap } from "@/lib/gsap";
import { EASE_GLASS, Reveal } from "@/components/motion/primitives";
import { AmbientBackdrop } from "@/components/motion/AmbientBackdrop";
import { MaskedImage } from "@/components/motion/MaskedImage";
import { ScrollScrubHeadline } from "@/components/motion/ScrollText";

/**
 * Full-width Enterprise Ecosystem section with:
 * - Self-drawing SVG circuit path animation (Framer Motion)
 * - Dual-row horizontal scroll-scrubbed parallax strip (GSAP ScrollTrigger)
 */
export function TechExpertiseSection() {
  const { technologyExpertise } = HOME_CONTENT;
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const half = Math.ceil(technologyExpertise.technologies.length / 2);
  const rowOne = technologyExpertise.technologies.slice(0, half);
  const rowTwo = technologyExpertise.technologies.slice(half);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".gsap-tech-watermark",
          { xPercent: 8 },
          {
            xPercent: -24,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
            },
          }
        );

        gsap.fromTo(
          ".gsap-tech-row-left",
          { xPercent: 10 },
          {
            xPercent: -16,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.75,
            },
          }
        );

        gsap.fromTo(
          ".gsap-tech-row-right",
          { xPercent: -16 },
          {
            xPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.75,
            },
          }
        );
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-x-clip px-4 py-10 sm:px-8 sm:py-14 lg:px-12 xl:px-16 2xl:px-20"
    >
      <AmbientBackdrop variant="section" />

      {/* Oversized Kinetic Scrubbed Watermark Text */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative -mb-6 overflow-hidden select-none sm:-mb-10"
      >
        <p className="gsap-tech-watermark whitespace-nowrap font-serif-display text-[clamp(48px,8vw,120px)] italic leading-none tracking-[-0.03em] text-[#216cd8]/8 will-change-transform">
          Cloud &nbsp;·&nbsp; SAP &nbsp;·&nbsp; DevOps &nbsp;·&nbsp; Cyber Security &nbsp;·&nbsp; Consulting &nbsp;·&nbsp; Web Engineering
        </p>
      </div>

      <Reveal>
        <div className="glass-strong overflow-hidden rounded-[28px] p-7 sm:p-10 lg:p-12 xl:p-14">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
              {technologyExpertise.eyebrow}
            </p>
            <ScrollScrubHeadline
              lead={technologyExpertise.headingLead}
              italicText={technologyExpertise.headingItalic}
              className="mt-3 font-serif-display text-[clamp(30px,4vw,48px)] leading-[1.12] tracking-[-0.02em] text-ink-primary"
            />
            <p className="mx-auto mt-3.5 max-w-[54ch] text-[14.5px] leading-[1.7] text-ink-secondary sm:text-[15.5px]">
              {technologyExpertise.subtitle}
            </p>
          </div>

          <div className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <MaskedImage
                src="/images/ref-hero-backdrop.jpg"
                alt="Integrated cloud, database, security, and analytics technology platforms"
                sizes="(max-width: 1024px) 100vw, 42vw"
                direction="left"
                containerClassName="aspect-[16/10] w-full rounded-[20px] border border-white/65 shadow-md"
              />
            </div>

            <div className="space-y-6 lg:col-span-7">
              {/* Self-Drawing SVG Circuit Hub Connector */}
              <div aria-hidden="true" className="hidden w-full sm:block">
                <svg
                  viewBox="0 0 520 56"
                  fill="none"
                  className="h-14 w-full text-accent"
                >
                  <motion.path
                    d="M8 28 H140 C160 28 168 10 192 10 H328 C352 10 360 28 380 28 H512"
                    stroke="#216cd8"
                    strokeOpacity="0.45"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    initial={prefersReduced ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 1.15, ease: EASE_GLASS }}
                  />
                  <motion.path
                    d="M8 28 H140 C160 28 168 46 192 46 H328 C352 46 360 28 380 28 H512"
                    stroke="#3ab07a"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                    strokeDasharray="4 6"
                    strokeLinecap="round"
                    initial={prefersReduced ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 1.35, delay: 0.15, ease: EASE_GLASS }}
                  />
                  <circle cx="8" cy="28" r="4" fill="#216cd8" />
                  <circle cx="260" cy="10" r="3.5" fill="#216cd8" />
                  <circle cx="260" cy="46" r="3.5" fill="#3ab07a" />
                  <circle cx="512" cy="28" r="4" fill="#216cd8" />
                </svg>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link href="/services" className="btn-accent-ghost">
                  <span>View All Capabilities</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <Link
                  href="/careers"
                  className="text-sm font-medium text-ink-secondary underline-offset-4 hover:text-ink-primary hover:underline"
                >
                  Explore Technology Careers
                </Link>
              </div>
            </div>
          </div>

          {/* Dual-Row Horizontal GSAP Scroll-Scrubbed Technology Parallax Strip */}
          <div className="mt-10 space-y-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <ul className="gsap-tech-row-left flex w-max gap-3 will-change-transform">
              {[...rowOne, ...rowOne].map((tech, i) => (
                <li
                  key={`r1-${tech}-${i}`}
                  aria-hidden={i >= rowOne.length}
                  className="glass-light shrink-0 rounded-full px-5 py-2.5 text-sm font-medium text-ink-primary shadow-sm"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <ul className="gsap-tech-row-right flex w-max gap-3 will-change-transform">
              {[...rowTwo, ...rowTwo].map((tech, i) => (
                <li
                  key={`r2-${tech}-${i}`}
                  aria-hidden={i >= rowTwo.length}
                  className="glass-light shrink-0 rounded-full px-5 py-2.5 text-sm font-medium text-ink-primary shadow-sm"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
