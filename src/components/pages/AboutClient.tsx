"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ABOUT_US_CONTENT } from "@/data/site-content";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/primitives";

export function AboutClient() {
  const { hero, story, vision, mission, coreValues, approach, closingCta } = ABOUT_US_CONTENT;

  return (
    <>
      {/* Section 01 — Split Hero with Framed Visual */}
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-6">
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                {hero.eyebrow}
              </p>
              <h1 className="mt-2 font-serif-display text-[clamp(36px,4.8vw,56px)] leading-[1.06] tracking-[-0.02em] text-ink-primary">
                {hero.headingLead}{" "}
                <em className="italic">{hero.headingItalic}</em>
              </h1>
              <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.72] text-ink-muted sm:text-[16px]">
                {hero.subtitle}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <div className="glass-strong overflow-hidden rounded-[24px] p-3">
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[16px]">
                  <Image
                    src="/images/about-hero.jpg"
                    alt="GBS Tech professionals collaborating over global network dashboards in a data center"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 02 — Our Story */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass-strong rounded-[26px] p-7 sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="space-y-5 lg:col-span-5">
                <div className="space-y-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                    {story.eyebrow}
                  </p>
                  <h2 className="font-serif-display text-[clamp(28px,3.6vw,40px)] leading-[1.12] tracking-[-0.02em] text-ink-primary">
                    {story.headingLead}{" "}
                    <em className="italic">{story.headingItalic}</em>
                  </h2>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-white/60">
                  <Image
                    src="/images/hero-consulting.jpg"
                    alt="Senior GBS Tech technology advisors meeting with a client"
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-4 lg:col-span-7">
                {story.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] leading-[1.72] text-ink-secondary sm:text-[15.5px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Sections 03 & 04 — Vision & Mission */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="glass-mid flex h-full flex-col justify-between rounded-[22px] p-7 sm:p-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                  {vision.eyebrow}
                </p>
                <h2 className="mt-2 font-serif-display text-[28px] leading-[1.2] text-ink-primary">
                  {vision.heading}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.72] text-ink-secondary">
                  {vision.body}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col justify-between rounded-[22px] bg-[#1A2E1F] p-7 text-white shadow-xl sm:p-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/55">
                  {mission.eyebrow}
                </p>
                <h2 className="mt-2 font-serif-display text-[28px] leading-[1.2] text-white">
                  {mission.heading}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.72] text-white/80">
                  {mission.body}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 05 — Core Values */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
              {coreValues.eyebrow}
            </p>
            <h2 className="font-serif-display text-[clamp(28px,4vw,42px)] leading-[1.15] tracking-[-0.02em] text-ink-primary">
              {coreValues.headingLead}{" "}
              <em className="italic">{coreValues.headingItalic}</em>
            </h2>
          </div>
        </Reveal>

        <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.values.map((val, idx) => (
            <StaggerItem key={val.title} className="h-full">
              <div className="glass-mid glass-mid-interactive h-full rounded-[20px] p-6 sm:p-7">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-accent-tint font-serif-display text-base text-accent">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 font-serif-display text-[22px] text-ink-primary">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {val.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Section 06 — Our Approach */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
              {approach.eyebrow}
            </p>
            <h2 className="font-serif-display text-[clamp(28px,4vw,42px)] leading-[1.15] tracking-[-0.02em] text-ink-primary">
              {approach.headingLead}{" "}
              <em className="italic">{approach.headingItalic}</em>
            </h2>
          </div>
        </Reveal>

        <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {approach.steps.map((s) => (
            <StaggerItem key={s.step} className="h-full">
              <div className="glass-mid glass-mid-interactive h-full rounded-[20px] p-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                  Step {s.step}
                </span>
                <h3 className="mt-2 font-serif-display text-[24px] text-ink-primary">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {s.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Section 07 — Closing CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass-strong flex flex-col items-start justify-between gap-6 rounded-[26px] p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="space-y-2">
              <h2 className="font-serif-display text-[clamp(26px,3.4vw,38px)] leading-tight text-ink-primary">
                {closingCta.headingLead}{" "}
                <em className="italic">{closingCta.headingItalic}</em>
              </h2>
              <p className="text-[15px] text-ink-muted">{closingCta.subtitle}</p>
            </div>
            <Link href="/contact-us" className="btn-primary shrink-0">
              <span>{closingCta.ctaLabel}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
