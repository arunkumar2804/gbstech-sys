"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { getGsap } from "@/lib/gsap";

const MILESTONES = [
  {
    value: "2012",
    label: "Established",
    detail: "Palatine, IL headquarters supporting global delivery.",
    speedClass: "gsap-card-a",
  },
  {
    value: "06",
    label: "Core Practices",
    detail: "Cloud, Web, DevOps, Security, Consulting & SAP.",
    speedClass: "gsap-card-b",
  },
  {
    value: "12+",
    label: "Ecosystems",
    detail: "From AWS & Azure to SAP, Salesforce & Workday.",
    speedClass: "gsap-card-c",
  },
] as const;

/**
 * Full-screen cinematic parallax band powered by GSAP ScrollTrigger depth scrubbing,
 * word-by-word scroll headline illumination, and Framer Motion hover feedback.
 */
export function ParallaxShowcaseBand() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".gsap-parallax-photo",
          { yPercent: -18, scale: 1.18 },
          {
            yPercent: 18,
            scale: 1.02,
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
          ".gsap-band-frame",
          { scale: 0.94, borderRadius: "40px" },
          {
            scale: 1,
            borderRadius: "28px",
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              end: "top 25%",
              scrub: 0.7,
            },
          }
        );

        gsap.fromTo(
          ".gsap-card-a",
          { y: 70 },
          {
            y: -40,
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
          ".gsap-card-b",
          { y: 112 },
          {
            y: -68,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.85,
            },
          }
        );

        gsap.fromTo(
          ".gsap-card-c",
          { y: 150 },
          {
            y: -92,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.05,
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
      className="w-full px-4 py-10 sm:px-8 sm:py-14 lg:px-12 xl:px-16 2xl:px-20"
    >
      <div className="gsap-band-frame relative min-h-[560px] w-full overflow-hidden rounded-[32px] border border-white/65 shadow-[0_24px_64px_rgba(10,29,61,0.2)] will-change-transform sm:min-h-[640px]">
        {/* Scrubbed Parallax Background Photo */}
        <div className="gsap-parallax-photo absolute -inset-y-[22%] inset-x-0 will-change-transform">
          <Image
            src="/images/about-hero.jpg"
            alt="GBS Tech specialists reviewing global technology systems"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Rich Brand Blue Atmosphere Veil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#07152e]/88 via-[#0d2d63]/72 to-[#216cd8]/48"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07152e]/85 via-transparent to-transparent"
        />

        {/* Foreground Content Grid */}
        <div className="relative z-10 flex min-h-[560px] flex-col justify-between gap-10 p-7 sm:min-h-[640px] sm:p-12 lg:p-16">
          <div className="max-w-4xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7cb2ff]" aria-hidden="true" />
              Enterprise Depth · Scroll Parallax
            </span>

            <h2 className="no-gsap-text font-serif-display text-[clamp(36px,5.2vw,68px)] leading-[1.03] tracking-[-0.02em] text-white">
              <span className="text-white">Built for scale.</span>{" "}
              <em className="italic text-[#b8d4ff]">Engineered for clarity.</em>
            </h2>

            <p className="max-w-[54ch] text-[15.5px] leading-[1.72] text-white/85 sm:text-[17px]">
              We bring consulting insight, engineering rigor, and specialized talent together so
              every modernization effort moves forward without disruption.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link href="/about-us" className="btn-primary">
                <span>Explore Our Story</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] border border-white/35 bg-white/15 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/25"
              >
                View All Practices
              </Link>
            </div>
          </div>

          {/* Three Strongly Staggered GSAP Parallax Glass Cards */}
          <div className="grid gap-4 sm:grid-cols-3 lg:gap-6">
            {MILESTONES.map((item) => (
              <div key={item.label} className={`${item.speedClass} will-change-transform`}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="h-full rounded-[22px] border border-white/35 bg-white/16 p-5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_12px_32px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:p-6"
                >
                  <p className="font-serif-display text-[clamp(36px,4vw,52px)] leading-none tracking-[-0.02em] text-white">
                    {item.value}
                  </p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#b8d4ff]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/80 sm:text-sm">
                    {item.detail}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
