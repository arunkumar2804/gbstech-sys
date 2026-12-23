"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CAREERS_CONTENT } from "@/data/site-content";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/primitives";
import { useConsultationModal } from "@/components/providers/ConsultationContext";

const TRACK_IMAGES = [
  "/images/service-cloud.jpg",
  "/images/service-enterprise.jpg",
  "/images/service-software.jpg",
  "/images/service-cybersecurity.jpg",
] as const;

export function CareersClient() {
  const { openConsultation } = useConsultationModal();

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-6">
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                {CAREERS_CONTENT.eyebrow}
              </p>
              <h1 className="mt-2 font-serif-display text-[clamp(36px,4.8vw,56px)] leading-[1.06] tracking-[-0.02em] text-ink-primary">
                {CAREERS_CONTENT.headingLead}{" "}
                <em className="italic">{CAREERS_CONTENT.headingItalic}</em>
              </h1>
              <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.72] text-ink-muted sm:text-[16px]">
                {CAREERS_CONTENT.subtitle}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <div className="glass-strong overflow-hidden rounded-[24px] p-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px]">
                  <Image
                    src="/images/service-devops.jpg"
                    alt="Engineers collaborating warmly on technology systems in a bright office"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <StaggerContainer className="grid gap-5 sm:grid-cols-2">
          {CAREERS_CONTENT.tracks.map((track, idx) => (
            <StaggerItem key={track.title} className="h-full">
              <div className="glass-mid glass-mid-interactive flex h-full flex-col justify-between overflow-hidden rounded-[20px] p-5 sm:p-6">
                <div>
                  <div className="relative mb-5 aspect-[16/9] w-full overflow-hidden rounded-[14px] border border-white/55">
                    <Image
                      src={TRACK_IMAGES[idx]}
                      alt={`${track.title} career track visual`}
                      fill
                      sizes="(max-width: 640px) 100vw, 500px"
                      className="object-cover"
                    />
                  </div>
                  <h2 className="font-serif-display text-[24px] text-ink-primary">
                    {track.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {track.description}
                  </p>
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.08em] text-accent">
                  {track.focus}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass-strong flex flex-col items-start justify-between gap-6 rounded-[26px] p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="space-y-2">
              <h2 className="font-serif-display text-[clamp(26px,3.4vw,38px)] leading-tight text-ink-primary">
                {CAREERS_CONTENT.ctaHeading}
              </h2>
              <p className="text-[15px] text-ink-muted">
                {CAREERS_CONTENT.ctaSubtitle}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openConsultation("Careers & Opportunities")}
                className="btn-primary"
              >
                <span>Share Your Profile</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
              <Link href="/contact-us" className="btn-ghost">
                {CAREERS_CONTENT.ctaLabel}
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
