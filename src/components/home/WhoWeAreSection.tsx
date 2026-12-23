"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOME_CONTENT } from "@/data/site-content";
import { Reveal } from "@/components/motion/primitives";

/**
 * Alternating Feature Story Block 1 (Jimo Zig-Zag Left Text / Right Visual).
 */
export function WhoWeAreSection() {
  const { whoWeAre } = HOME_CONTENT;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Reveal>
        <div className="glass-mid rounded-[28px] p-7 sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Story Narrative */}
            <div className="space-y-5 lg:col-span-6">
              <div className="space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                  {whoWeAre.eyebrow}
                </p>
                <h2 className="font-serif-display text-[clamp(28px,3.8vw,42px)] leading-[1.12] tracking-[-0.02em] text-ink-primary">
                  {whoWeAre.headingLead}{" "}
                  <em className="italic">{whoWeAre.headingItalic}</em>
                </h2>
              </div>

              <div className="space-y-3.5">
                {whoWeAre.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] leading-[1.72] text-ink-secondary sm:text-[15.5px]"
                  >
                    {p}
                  </p>
                ))}
              </div>

              <div className="pt-2">
                <Link href={whoWeAre.ctaHref} className="btn-accent-ghost">
                  <span>{whoWeAre.ctaLabel}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Framed Photography */}
            <div className="lg:col-span-6">
              <div className="glass-strong relative overflow-hidden rounded-[22px] p-2.5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px]">
                  <Image
                    src="/images/hero-consulting.jpg"
                    alt="GBS Tech advisors partnering with business leaders in a sunlit room"
                    fill
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A2E1F]/55 via-transparent to-transparent"
                  />
                  <div className="glass-strong absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-[14px] px-4 py-2.5">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-accent">
                        Since 2012
                      </p>
                      <p className="font-serif-display text-sm text-ink-primary sm:text-base">
                        Connecting people, technology &amp; business clarity
                      </p>
                    </div>
                    <span className="hidden rounded-full bg-accent-tint px-2.5 py-1 text-[11px] font-medium text-accent sm:inline-flex">
                      Palatine, IL
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
