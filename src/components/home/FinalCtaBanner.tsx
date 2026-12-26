"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_CONTACT, HOME_CONTENT } from "@/data/site-content";
import { getGsap } from "@/lib/gsap";
import { AmbientBackdrop } from "@/components/motion/AmbientBackdrop";
import { ScrollScrubHeadline } from "@/components/motion/ScrollText";

/**
 * Centered Jimo-style Closing Conversion Banner with scrubbed GSAP scale-up lift
 * and contact information.
 */
export function FinalCtaBanner() {
  const { closingCta } = HOME_CONTENT;
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".gsap-cta-card",
          { scale: 0.9, y: 64, rotateX: 6, transformPerspective: 1200 },
          {
            scale: 1,
            y: 0,
            rotateX: 0,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              end: "center 55%",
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
      className="relative w-full overflow-x-clip px-4 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-16 2xl:px-20"
    >
      <AmbientBackdrop variant="cta" />

      <div className="gsap-cta-card glass-strong rounded-[30px] p-8 text-center will-change-transform sm:p-12 lg:p-16">
        <div className="mx-auto max-w-3xl space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
            Get Started
          </p>
          <ScrollScrubHeadline
            lead={closingCta.headingLead}
            italicText={closingCta.headingItalic}
            className="font-serif-display text-[clamp(32px,4.4vw,54px)] leading-[1.08] tracking-[-0.02em] text-ink-primary"
          />
          <p className="mx-auto max-w-[54ch] text-[15px] leading-[1.72] text-ink-muted sm:text-[16.5px]">
            {closingCta.subtitle}
          </p>

          <div className="flex flex-wrap justify-center gap-3.5 pt-2">
            <Link href={closingCta.ctaHref} className="btn-primary">
              <span>{closingCta.ctaLabel}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-3.5 text-left sm:grid-cols-3">
          <div className="glass-light flex items-center gap-3 rounded-[14px] px-4 py-3.5 text-xs sm:text-[13px]">
            <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
            <span className="text-ink-secondary">
              {COMPANY_CONTACT.addressLine1}, {COMPANY_CONTACT.addressLine2}
            </span>
          </div>

          <a
            href={COMPANY_CONTACT.phoneHref}
            className="glass-light flex items-center gap-3 rounded-[14px] px-4 py-3.5 text-xs font-medium text-ink-primary hover:text-accent hover:underline sm:text-[13px]"
          >
            <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
            <span>{COMPANY_CONTACT.phoneDisplay}</span>
          </a>

          <a
            href={COMPANY_CONTACT.emailHref}
            className="glass-light flex items-center gap-3 rounded-[14px] px-4 py-3.5 text-xs font-medium text-ink-primary hover:text-accent hover:underline sm:text-[13px]"
          >
            <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
            <span>{COMPANY_CONTACT.email}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
