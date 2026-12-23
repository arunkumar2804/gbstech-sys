"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import {
  SERVICE_DETAILS,
  type ServiceDetailPageContent,
} from "@/data/site-content";
import { DomainIcon } from "@/components/ui/IconMap";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/primitives";
import { useConsultationModal } from "@/components/providers/ConsultationContext";

export function ServiceDetailClient({
  service,
}: {
  service: ServiceDetailPageContent;
}) {
  const { openConsultation } = useConsultationModal();
  const otherServices = SERVICE_DETAILS.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* Split Hero with Framed Service Photography */}
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink-primary"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Back to All Services</span>
        </Link>

        <div className="mt-6 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-6">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-tint text-accent">
                  <DomainIcon name={service.icon} className="h-5 w-5" />
                </span>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                  {service.label}
                </p>
              </div>

              <h1 className="mt-4 font-serif-display text-[clamp(34px,4.6vw,54px)] leading-[1.06] tracking-[-0.02em] text-ink-primary">
                {service.heroHeadingLead}{" "}
                <em className="italic">{service.heroHeadingItalic}</em>
              </h1>

              <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.72] text-ink-muted sm:text-[16px]">
                {service.heroSubtitle}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <div className="glass-strong overflow-hidden rounded-[24px] p-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px]">
                  <Image
                    src={service.imageSrc}
                    alt={service.imageAlt}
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

      {/* Overview */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass-strong rounded-[26px] p-7 sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="space-y-2.5 lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                  OVERVIEW
                </p>
                <h2 className="font-serif-display text-[clamp(26px,3.4vw,38px)] leading-[1.15] text-ink-primary">
                  {service.overviewHeading}
                </h2>
              </div>

              <div className="space-y-4 lg:col-span-7">
                {service.overviewParagraphs.map((paragraph, idx) => (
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

      {/* Our Capabilities */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
              OUR CAPABILITIES
            </p>
            <h2 className="font-serif-display text-[clamp(28px,3.8vw,40px)] leading-[1.15] text-ink-primary">
              Focused expertise across every stage
            </h2>
          </div>
        </Reveal>

        <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-2">
          {service.capabilities.map((cap, idx) => (
            <StaggerItem key={cap.title} className="h-full">
              <div className="glass-mid glass-mid-interactive h-full rounded-[20px] p-6 sm:p-7">
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-serif-display text-[22px] text-ink-primary">
                  {cap.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {cap.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Optional Technology Expertise Section */}
      {service.technologyGroups && service.technologyGroups.length > 0 ? (
        <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <Reveal>
            <div className="glass-mid rounded-[22px] p-7 sm:p-9">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                OUR TECHNOLOGY EXPERTISE
              </p>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                {service.technologyGroups.map((group) => (
                  <div key={group.title} className="glass-light rounded-[16px] p-5">
                    <h3 className="font-serif-display text-lg text-ink-primary">
                      {group.title}
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full bg-accent-tint px-3 py-1 text-xs font-medium text-accent"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>
      ) : null}

      {/* Business Value (Solid #1A2E1F) + Closing CTA */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-[24px] bg-[#1A2E1F] p-7 text-white shadow-xl sm:p-9">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/55">
                  BUSINESS VALUE
                </p>
                <h2 className="mt-2 font-serif-display text-[28px] leading-[1.2] text-white">
                  {service.businessValueHeading}
                </h2>
                <ul className="mt-6 space-y-3">
                  {service.businessValueBullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-white/85"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-data-green"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="glass-strong flex h-full flex-col justify-between rounded-[24px] p-7 sm:p-9">
              <div className="space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                  NEXT STEP
                </p>
                <h2 className="font-serif-display text-[30px] leading-[1.18] text-ink-primary">
                  {service.closingHeading}
                </h2>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  Share your goals with our specialists and discover how GBS Tech can support your
                  upcoming initiatives.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openConsultation(service.label)}
                  className="btn-primary"
                >
                  <span>{service.closingCtaLabel}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </button>
                <Link href="/contact-us" className="btn-ghost">
                  Contact Page
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <div className="glass-mid rounded-[22px] p-6 sm:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
            Related Practices
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="btn-ghost !min-h-10 !rounded-full !px-4 !py-2 !text-xs"
              >
                {other.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
