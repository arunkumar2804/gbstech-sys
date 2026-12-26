"use client";

import React, { useEffect, useRef } from "react";
import { HOME_CONTENT } from "@/data/site-content";
import { getGsap } from "@/lib/gsap";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/primitives";
import { MaskedImage } from "@/components/motion/MaskedImage";
import { ScrollScrubHeadline } from "@/components/motion/ScrollText";

/**
 * Why GBS Tech — Centered word-scrubbed heading + Deep Blue #0a1d3d→#216cd8 anchor card
 * + intensive GSAP counter-depth parallax pillar grid.
 */
export function WhyGbsSection() {
  const { whyGbsTech } = HOME_CONTENT;
  const featuredItem =
    whyGbsTech.items.find((item) => item.featured) ?? whyGbsTech.items[2];
  const pillarItems = whyGbsTech.items.filter((item) => item !== featuredItem);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".gsap-why-anchor",
          { y: 54, scale: 0.96 },
          {
            y: -36,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );

        gsap.fromTo(
          ".gsap-why-col-a",
          { y: 74, rotate: -1.4 },
          {
            y: -48,
            rotate: 1.2,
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
          ".gsap-why-col-b",
          { y: -42, rotate: 1.4 },
          {
            y: 64,
            rotate: -1.2,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.95,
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
      className="w-full overflow-x-clip px-4 py-14 sm:px-8 sm:py-20 lg:px-12 xl:px-16 2xl:px-20"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
          {whyGbsTech.eyebrow}
        </p>
        <ScrollScrubHeadline
          lead={whyGbsTech.headingLead}
          italicText={whyGbsTech.headingItalic}
          className="mt-3 font-serif-display text-[clamp(30px,4.2vw,48px)] leading-[1.12] tracking-[-0.02em] text-ink-primary"
        />
      </div>

      <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-12">
        {/* Left Deep Brand Blue Contrast Anchor Card (Zero Green!) */}
        <div className="gsap-why-anchor lg:col-span-5 will-change-transform">
          <Reveal className="h-full">
            <article className="anchor-card-blue flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#7cb2ff]/30 bg-[#0a1d3d] p-5 text-white shadow-[0_24px_60px_rgba(10,29,61,0.28)] sm:p-7">
              <MaskedImage
                src="/images/service-team.jpg"
                alt="Collaborative GBS Tech consulting and staffing specialists"
                sizes="(max-width: 1024px) 100vw, 40vw"
                direction="center"
                containerClassName="aspect-[4/3] w-full rounded-[16px] border border-white/20"
              />

              <div className="mt-6 space-y-2.5">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#c7dcff]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7cb2ff]" aria-hidden="true" />
                  Our Partnership Focus
                </span>
                <h3 className="font-serif-display text-[26px] leading-[1.18] text-white sm:text-[28px]">
                  {featuredItem.title}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-white/85">
                  {featuredItem.description}
                </p>
              </div>
            </article>
          </Reveal>
        </div>

        {/* Right 2x2 Frosted Pillar Grid with Intensive GSAP Counter-Depth Scrubbing */}
        <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
          {pillarItems.map((item, idx) => (
            <div
              key={item.title}
              className={`${
                idx % 2 === 0 ? "gsap-why-col-a" : "gsap-why-col-b"
              } h-full will-change-transform`}
            >
              <StaggerItem className="h-full">
                <article className="glass-mid glass-mid-interactive flex h-full flex-col justify-between rounded-[22px] p-6 sm:p-7">
                  <div>
                    <span className="inline-flex rounded-full bg-accent-tint px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3.5 font-serif-display text-[22px] leading-[1.24] text-ink-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            </div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
