"use client";

import React from "react";
import Image from "next/image";
import { HOME_CONTENT } from "@/data/site-content";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/primitives";

/**
 * Alternating Feature Story Block 2 (Jimo Centered Header + Left Dark Anchor Card
 * Paired with 2x2 Frosted Glass Pillars).
 */
export function WhyGbsSection() {
  const { whyGbsTech } = HOME_CONTENT;
  const featuredItem =
    whyGbsTech.items.find((item) => item.featured) ?? whyGbsTech.items[2];
  const pillarItems = whyGbsTech.items.filter((item) => item !== featuredItem);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
            {whyGbsTech.eyebrow}
          </p>
          <h2 className="mt-3 font-serif-display text-[clamp(28px,4vw,44px)] leading-[1.14] tracking-[-0.02em] text-ink-primary">
            {whyGbsTech.headingLead}{" "}
            <em className="italic">{whyGbsTech.headingItalic}</em>
          </h2>
        </div>
      </Reveal>

      <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-12">
        {/* Left Solid Dark Contrast Anchor Card (Featured Philosophy + Framed Photo) */}
        <Reveal className="lg:col-span-5">
          <article className="flex h-full flex-col justify-between overflow-hidden rounded-[24px] bg-[#1A2E1F] p-5 text-white shadow-xl sm:p-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] border border-white/15">
              <Image
                src="/images/service-team.jpg"
                alt="Collaborative GBS Tech consulting and staffing specialists"
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover"
              />
            </div>

            <div className="mt-6 space-y-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/60">
                Our Partnership Focus
              </span>
              <h3 className="font-serif-display text-[24px] leading-[1.2] text-white sm:text-[26px]">
                {featuredItem.title}
              </h3>
              <p className="text-[14.5px] leading-relaxed text-white/80">
                {featuredItem.description}
              </p>
            </div>
          </article>
        </Reveal>

        {/* Right 2x2 Frosted Pillar Grid */}
        <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {pillarItems.map((item, idx) => (
            <StaggerItem key={item.title} className="h-full">
              <article className="glass-mid glass-mid-interactive flex h-full flex-col justify-between rounded-[20px] p-6 sm:p-7">
                <div>
                  <span className="inline-flex rounded-full bg-accent-tint px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3.5 font-serif-display text-[21px] leading-[1.25] text-ink-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
