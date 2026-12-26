"use client";

import React, { useState } from "react";
import { Check, Clock, Copy, Globe2, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_CONTACT, CONTACT_US_CONTENT } from "@/data/site-content";
import { Reveal } from "@/components/motion/primitives";
import { AmbientBackdrop } from "@/components/motion/AmbientBackdrop";
import { MaskedImage } from "@/components/motion/MaskedImage";

export function ContactClient() {
  const [copiedField, setCopiedField] = useState<"phone" | "email" | null>(null);
  const { hero } = CONTACT_US_CONTENT;

  const handleCopy = async (value: string, field: "phone" | "email") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard blocked
    }
  };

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
              <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.72] text-ink-muted sm:text-[16px]">
                {hero.subtitle}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <div className="glass-strong overflow-hidden rounded-[24px] p-3">
                <MaskedImage
                  src="/images/hero-consulting.jpg"
                  alt="GBS Tech advisors having a focused consultation with a client"
                  priority
                  direction="center"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  containerClassName="aspect-[16/10] w-full rounded-[16px]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 02 — Headquarters & Contact Information Only */}
      <section className="w-full px-4 pb-16 pt-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <Reveal>
          <div className="glass-strong rounded-[28px] p-6 sm:p-10 lg:p-12">
            <div role="status" aria-live="polite" className="visually-hidden">
              {copiedField === "phone"
                ? "Phone number copied to clipboard."
                : copiedField === "email"
                  ? "Email address copied to clipboard."
                  : ""}
            </div>

            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <MaskedImage
                  src="/images/service-enterprise.jpg"
                  alt="Modern corporate glass towers representing GBS Tech headquarters"
                  direction="up"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  containerClassName="aspect-[4/3] w-full rounded-[20px] border border-white/60 shadow-md"
                />
              </div>

              <div className="space-y-6 lg:col-span-7">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                    {COMPANY_CONTACT.officeLabel}
                  </p>
                  <h2 className="mt-2 font-serif-display text-[clamp(28px,3.6vw,42px)] leading-[1.14] text-ink-primary">
                    Palatine, Illinois
                  </h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="glass-light flex items-start gap-3.5 rounded-[18px] p-5 text-sm">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent">
                      <MapPin aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-medium text-ink-primary">Address</p>
                      <p className="mt-1 text-ink-secondary">
                        {COMPANY_CONTACT.addressLine1}
                        <br />
                        {COMPANY_CONTACT.addressLine2}, {COMPANY_CONTACT.country}
                      </p>
                    </div>
                  </div>

                  <div className="glass-light flex items-start justify-between gap-3 rounded-[18px] p-5 text-sm">
                    <div className="flex items-start gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent">
                        <Phone aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-medium text-ink-primary">Phone</p>
                        <a
                          href={COMPANY_CONTACT.phoneHref}
                          className="mt-1 inline-block font-medium text-accent hover:underline"
                        >
                          {COMPANY_CONTACT.phoneDisplay}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(COMPANY_CONTACT.phoneDisplay, "phone")}
                      aria-label="Copy phone number"
                      className="btn-ghost !min-h-9 !rounded-lg !px-2.5 !py-1 !text-xs"
                    >
                      {copiedField === "phone" ? (
                        <>
                          <Check aria-hidden="true" className="h-3.5 w-3.5 text-status-success" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="glass-light flex items-start justify-between gap-3 rounded-[18px] p-5 text-sm">
                    <div className="flex items-start gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent">
                        <Mail aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-medium text-ink-primary">Email</p>
                        <a
                          href={COMPANY_CONTACT.emailHref}
                          className="mt-1 inline-block font-medium text-accent hover:underline"
                        >
                          {COMPANY_CONTACT.email}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(COMPANY_CONTACT.email, "email")}
                      aria-label="Copy email address"
                      className="btn-ghost !min-h-9 !rounded-lg !px-2.5 !py-1 !text-xs"
                    >
                      {copiedField === "email" ? (
                        <>
                          <Check aria-hidden="true" className="h-3.5 w-3.5 text-status-success" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="glass-light flex items-start gap-3.5 rounded-[18px] p-5 text-sm">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/55 text-ink-secondary">
                      <Clock aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-medium text-ink-primary">Business Hours</p>
                      <p className="mt-1 text-ink-secondary">{COMPANY_CONTACT.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="glass-light flex items-center gap-3.5 rounded-[18px] p-5 text-sm">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/55 text-ink-secondary">
                    <Globe2 aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-medium text-ink-primary">Coverage</p>
                    <p className="mt-0.5 text-ink-secondary">
                      {COMPANY_CONTACT.deliveryFootprint}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
