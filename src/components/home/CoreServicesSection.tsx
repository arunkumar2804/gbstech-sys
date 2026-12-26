"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { HOME_CONTENT, SERVICE_DETAILS } from "@/data/site-content";
import { DomainIcon } from "@/components/ui/IconMap";
import { EASE_GLASS, Reveal } from "@/components/motion/primitives";
import { ScrollScrubHeadline } from "@/components/motion/ScrollText";

/**
 * Section 03 — Jimo-style Centered Intro + Interactive Suite Tab Switcher
 * + Frosted Glass Live Preview Stage + Compact 6-Practice Quick Index.
 */
export function CoreServicesSection() {
  const { servicesSection } = HOME_CONTENT;
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = SERVICE_DETAILS[activeIndex] ?? SERVICE_DETAILS[0];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((idx + 1) % SERVICE_DETAILS.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((idx - 1 + SERVICE_DETAILS.length) % SERVICE_DETAILS.length);
    }
  };

  return (
    <section className="w-full px-4 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-16 2xl:px-20">
      {/* Jimo-style Centered Section Header */}
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
            {servicesSection.eyebrow}
          </p>
          <ScrollScrubHeadline
            lead={servicesSection.headingLead}
            italicText={servicesSection.headingItalic}
            className="mt-3 font-serif-display text-[clamp(30px,4.2vw,48px)] leading-[1.12] tracking-[-0.02em] text-ink-primary"
          />
          <p className="mx-auto mt-4 max-w-[54ch] text-[15px] leading-[1.72] text-ink-muted sm:text-[16px]">
            {servicesSection.intro}
          </p>
        </div>
      </Reveal>

      {/* Interactive Practice Tab Bar */}
      <div className="mt-9 flex justify-center">
        <div
          role="tablist"
          aria-label="Core Technology Practices"
          className="glass-mid inline-flex max-w-full flex-wrap justify-center gap-1.5 rounded-[22px] p-1.5 sm:rounded-full"
        >
          {SERVICE_DETAILS.map((srv, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={srv.slug}
                id={`tab-${srv.slug}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`panel-${srv.slug}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-[13px] ${
                  isSelected
                    ? "text-white"
                    : "text-ink-secondary hover:bg-white/55 hover:text-ink-primary"
                }`}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="activeServiceTabPill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-accent shadow-[0_6px_18px_rgba(33,108,216,0.3)]"
                  />
                ) : null}
                <DomainIcon name={srv.icon} className="h-3.5 w-3.5 shrink-0" />
                <span>{srv.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Frosted Preview Stage */}
      <div className="mt-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.slug}
            id={`panel-${activeService.slug}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeService.slug}`}
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE_GLASS }}
            className="glass-strong overflow-hidden rounded-[28px] p-5 sm:p-8 lg:p-10"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Narrative & Top Capabilities */}
              <div className="space-y-5 lg:col-span-6">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-accent-tint text-accent">
                    <DomainIcon name={activeService.icon} className="h-4 w-4" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                    {activeService.number} · {activeService.label}
                  </span>
                </div>

                <h3 className="font-serif-display text-[clamp(26px,3.2vw,36px)] leading-[1.15] tracking-[-0.02em] text-ink-primary">
                  {activeService.heroHeadingLead}{" "}
                  <em className="italic">{activeService.heroHeadingItalic}</em>
                </h3>

                <p className="text-[15px] leading-[1.72] text-ink-secondary">
                  {activeService.overviewParagraphs[0]}
                </p>

                <ul className="space-y-2.5 pt-1">
                  {activeService.capabilities.slice(0, 3).map((cap) => (
                    <li
                      key={cap.title}
                      className="glass-light flex items-start gap-3 rounded-[14px] p-3.5"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      />
                      <div>
                        <p className="text-sm font-semibold text-ink-primary">
                          {cap.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                          {cap.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link href={`/services/${activeService.slug}`} className="btn-primary">
                    <span>Explore {activeService.label}</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                  <Link href="/contact-us" className="btn-ghost">
                    Connect with Us
                  </Link>
                </div>
              </div>

              {/* Right Visual Stage with Masked Reveal */}
              <div className="lg:col-span-6">
                <motion.div
                  initial={
                    prefersReduced
                      ? false
                      : { clipPath: "inset(10% 10% 10% 10% round 26px)", opacity: 0.7 }
                  }
                  animate={{
                    clipPath: "inset(0% 0% 0% 0% round 22px)",
                    opacity: 1,
                  }}
                  transition={{ duration: 0.55, ease: EASE_GLASS }}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-white/65 shadow-md"
                >
                  <Image
                    src={activeService.imageSrc}
                    alt={activeService.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A2E1F]/65 via-transparent to-transparent"
                  />
                  <div className="glass-strong absolute inset-x-4 bottom-4 rounded-[16px] p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-accent">
                      Business Impact
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-primary sm:text-[13px]">
                      {activeService.shortDescription}
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Compact 6-Practice Quick Index Grid Below Stage */}
      <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICE_DETAILS.map((srv, idx) => {
          const isActive = idx === activeIndex;
          return (
            <Link
              key={srv.slug}
              href={`/services/${srv.slug}`}
              className={`group glass-mid glass-mid-interactive flex items-center justify-between gap-3 rounded-[16px] p-4 ${
                isActive ? "ring-1 ring-accent/35" : ""
              }`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent">
                  <DomainIcon name={srv.icon} className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                    {srv.number}
                  </p>
                  <p className="truncate font-serif-display text-[17px] leading-tight text-ink-primary">
                    {srv.label}
                  </p>
                </div>
              </div>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
