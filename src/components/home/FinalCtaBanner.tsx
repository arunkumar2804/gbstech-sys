"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_CONTACT, HOME_CONTENT } from "@/data/site-content";
import { Reveal } from "@/components/motion/primitives";
import { useConsultationModal } from "@/components/providers/ConsultationContext";

/**
 * Centered Jimo-style Closing Conversion Banner.
 */
export function FinalCtaBanner() {
  const { openConsultation } = useConsultationModal();
  const { closingCta } = HOME_CONTENT;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Reveal>
        <div className="glass-strong rounded-[28px] p-8 text-center sm:p-12 lg:p-14">
          <div className="mx-auto max-w-2xl space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
              Get Started
            </p>
            <h2 className="font-serif-display text-[clamp(30px,4vw,46px)] leading-[1.12] tracking-[-0.02em] text-ink-primary">
              {closingCta.headingLead}{" "}
              <em className="italic">{closingCta.headingItalic}</em>
            </h2>
            <p className="mx-auto max-w-[52ch] text-[15px] leading-[1.72] text-ink-muted sm:text-[16px]">
              {closingCta.subtitle}
            </p>

            <div className="flex flex-wrap justify-center gap-3.5 pt-2">
              <Link href={closingCta.ctaHref} className="btn-primary">
                <span>{closingCta.ctaLabel}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>

              <button
                type="button"
                onClick={() => openConsultation()}
                className="btn-ghost"
              >
                Quick Enquiry
              </button>
            </div>
          </div>

          <div className="mx-auto mt-8 grid max-w-3xl gap-3 text-left sm:grid-cols-3">
            <div className="glass-light flex items-center gap-3 rounded-[14px] px-4 py-3 text-xs sm:text-[13px]">
              <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
              <span className="text-ink-secondary">
                {COMPANY_CONTACT.addressLine1}, {COMPANY_CONTACT.addressLine2}
              </span>
            </div>

            <a
              href={COMPANY_CONTACT.phoneHref}
              className="glass-light flex items-center gap-3 rounded-[14px] px-4 py-3 text-xs font-medium text-ink-primary hover:text-accent hover:underline sm:text-[13px]"
            >
              <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
              <span>{COMPANY_CONTACT.phoneDisplay}</span>
            </a>

            <a
              href={COMPANY_CONTACT.emailHref}
              className="glass-light flex items-center gap-3 rounded-[14px] px-4 py-3 text-xs font-medium text-ink-primary hover:text-accent hover:underline sm:text-[13px]"
            >
              <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
              <span>{COMPANY_CONTACT.email}</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
