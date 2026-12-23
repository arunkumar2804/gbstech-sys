"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { COMPANY_CONTACT, SERVICE_DETAILS, SITE_META } from "@/data/site-content";
import { useConsultationModal } from "@/components/providers/ConsultationContext";

export function SiteFooter() {
  const { openConsultation } = useConsultationModal();

  return (
    <footer className="mx-auto w-full max-w-6xl px-4 pb-10 pt-6 sm:px-6 lg:px-8">
      <div className="glass-mid rounded-[24px] p-8 sm:p-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-4 lg:col-span-4">
            <Link href="/" className="inline-block rounded-lg">
              <BrandLogo showTagline />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
              {SITE_META.legalName} has been helping organizations address complex technology
              requirements through specialized IT consulting, innovative solutions and skilled
              technology professionals since {SITE_META.foundedYear}.
            </p>
            <button
              type="button"
              onClick={() => openConsultation()}
              className="btn-accent-ghost !min-h-10 !px-4 !py-2 !text-xs"
            >
              Connect with Our Experts
            </button>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-ink-secondary transition-colors hover:text-ink-primary hover:underline"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  className="text-ink-secondary transition-colors hover:text-ink-primary hover:underline"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-ink-secondary transition-colors hover:text-ink-primary hover:underline"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="text-ink-secondary transition-colors hover:text-ink-primary hover:underline"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="text-ink-secondary transition-colors hover:text-ink-primary hover:underline"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
              Our Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_DETAILS.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="text-ink-secondary transition-colors hover:text-ink-primary hover:underline"
                  >
                    {srv.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
              {COMPANY_CONTACT.officeLabel}
            </h2>
            <address className="mt-4 space-y-3 text-sm not-italic text-ink-secondary">
              <div className="flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  {COMPANY_CONTACT.addressLine1}
                  <br />
                  {COMPANY_CONTACT.addressLine2}, {COMPANY_CONTACT.country}
                </span>
              </div>
              <div>
                <a
                  href={COMPANY_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2.5 font-medium text-ink-primary hover:text-accent hover:underline"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
                  <span>{COMPANY_CONTACT.phoneDisplay}</span>
                </a>
              </div>
              <div>
                <a
                  href={COMPANY_CONTACT.emailHref}
                  className="inline-flex items-center gap-2.5 font-medium text-ink-primary hover:text-accent hover:underline"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
                  <span>{COMPANY_CONTACT.email}</span>
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-ink-primary/10 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            &copy; {SITE_META.foundedYear}–2026 {SITE_META.legalName}. All rights reserved.
          </p>
          <p>{COMPANY_CONTACT.deliveryFootprint}</p>
        </div>
      </div>
    </footer>
  );
}
