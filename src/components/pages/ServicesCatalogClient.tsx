"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  HOME_CONTENT,
  SERVICE_DETAILS,
  SERVICES_OVERVIEW_CONTENT,
} from "@/data/site-content";
import { DomainIcon } from "@/components/ui/IconMap";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/primitives";
import { AmbientBackdrop } from "@/components/motion/AmbientBackdrop";
import { MaskedImage } from "@/components/motion/MaskedImage";

export function ServicesCatalogClient() {
  const { hero, introduction, technologyExpertise, closingCta } =
    SERVICES_OVERVIEW_CONTENT;
  const { technologies } = HOME_CONTENT.technologyExpertise;

  return (
    <>
      {/* Section 01 — Split Hero with Masked Visual */}
      <section className="relative w-full overflow-x-clip px-4 pb-8 pt-12 sm:px-8 sm:pt-16 lg:px-12 xl:px-16 2xl:px-20">
        <AmbientBackdrop variant="hero" />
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
              <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.72] text-ink-muted sm:text-[16px]">
                {hero.subtitle}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <div className="glass-strong overflow-hidden rounded-[24px] p-3">
                <MaskedImage
                  src="/images/services-cover.jpg"
                  alt="Interlocking glowing digital gears showcasing GBS Tech IT services"
                  priority
                  direction="center"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  containerClassName="aspect-[4/3] w-full rounded-[16px]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 02 — Introduction */}
      <section className="w-full px-4 py-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <Reveal>
          <div className="glass-mid rounded-[24px] p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="space-y-2.5 lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                  {introduction.eyebrow}
                </p>
                <h2 className="font-serif-display text-[clamp(26px,3.4vw,38px)] leading-[1.15] text-ink-primary">
                  {introduction.headingLead}{" "}
                  <em className="italic">{introduction.headingItalic}</em>
                </h2>
              </div>

              <div className="space-y-4 lg:col-span-7">
                {introduction.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] leading-[1.72] text-ink-secondary sm:text-[15.5px]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 03 — Our Core Services with Images */}
      <section className="w-full px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
              OUR CORE SERVICES
            </p>
            <h2 className="font-serif-display text-[clamp(28px,4vw,42px)] leading-[1.15] tracking-[-0.02em] text-ink-primary">
              Six specialized practices,{" "}
              <em className="italic">one cohesive partner.</em>
            </h2>
          </div>
        </Reveal>

        <StaggerContainer className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_DETAILS.map((srv) => (
            <StaggerItem key={srv.slug} className="h-full">
              <article className="glass-mid glass-mid-interactive flex h-full flex-col justify-between overflow-hidden rounded-[20px] p-4 sm:p-5">
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-white/55">
                    <Image
                      src={srv.imageSrc}
                      alt={srv.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                      className="object-cover"
                    />
                    <span className="glass-strong absolute left-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg text-accent">
                      <DomainIcon name={srv.icon} className="h-4 w-4" />
                    </span>
                    <span className="glass-strong absolute right-3 top-3 rounded-full px-2.5 py-0.5 font-serif-display text-sm text-ink-primary">
                      {srv.number}
                    </span>
                  </div>

                  <div className="px-1 pt-5">
                    <h3 className="font-serif-display text-[22px] text-ink-primary">
                      {srv.label}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-ink-secondary">
                      {srv.overviewServiceDescription}
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-ink-primary/10 px-1 pt-4">
                  <Link
                    href={`/services/${srv.slug}`}
                    className="btn-accent-ghost w-full justify-between !text-[13.5px]"
                  >
                    <span>Discover More</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Section 04 — Technology Expertise */}
      <section className="w-full px-4 py-8 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <Reveal>
          <div className="glass-mid rounded-[24px] p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-3 lg:col-span-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                  {technologyExpertise.eyebrow}
                </p>
                <h2 className="font-serif-display text-[clamp(26px,3.6vw,38px)] leading-[1.15] text-ink-primary">
                  {technologyExpertise.headingLead}{" "}
                  <em className="italic">{technologyExpertise.headingItalic}</em>
                </h2>
                {technologyExpertise.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[14.5px] leading-[1.7] text-ink-secondary">
                    {p}
                  </p>
                ))}
              </div>

              <div className="space-y-5 lg:col-span-6">
                <MaskedImage
                  src="/images/ref-hero-backdrop.jpg"
                  alt="Integrated cloud, database, security, and analytics technology stack"
                  direction="left"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  containerClassName="aspect-[21/9] w-full rounded-[16px] border border-white/60"
                />
                <ul className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <li
                      key={tech}
                      className="glass-light rounded-full px-4 py-2 text-sm font-medium text-ink-primary"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 05 — Closing CTA */}
      <section className="w-full px-4 pb-16 pt-8 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <Reveal>
          <div className="glass-strong flex flex-col items-start justify-between gap-6 rounded-[26px] p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="space-y-2">
              <h2 className="font-serif-display text-[clamp(26px,3.4vw,38px)] leading-tight text-ink-primary">
                {closingCta.headingLead}{" "}
                <em className="italic">{closingCta.headingItalic}</em>
              </h2>
              <p className="max-w-[50ch] text-[15px] text-ink-muted">
                {closingCta.subtitle}
              </p>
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
