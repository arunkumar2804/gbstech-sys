"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check, Clock, Copy, Globe2, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_CONTACT, CONTACT_US_CONTENT } from "@/data/site-content";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/primitives";
import { ConsultationForm } from "@/components/forms/ConsultationForm";

export function ContactClient() {
  const [copiedField, setCopiedField] = useState<"phone" | "email" | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string>("Business Enquiries");
  const { hero, connect, form } = CONTACT_US_CONTENT;

  const handleCopy = async (value: string, field: "phone" | "email") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  const handleChannelPick = (topic: string) => {
    setSelectedTopic(topic);
    const el = document.getElementById("contact-form-section");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Section 01 — Split Hero with Framed Visual */}
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 sm:pt-16 lg:px-8">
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
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px]">
                  <Image
                    src="/images/hero-consulting.jpg"
                    alt="GBS Tech advisors having a focused consultation with a client"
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

      {/* Section 02 — Connect With Us */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
              {connect.eyebrow}
            </p>
            <h2 className="font-serif-display text-[clamp(28px,3.8vw,40px)] leading-[1.15] text-ink-primary">
              {connect.headingLead}{" "}
              <em className="italic">{connect.headingItalic}</em>
            </h2>
            <p className="text-[15px] leading-[1.7] text-ink-muted">
              {connect.subtitle}
            </p>
          </div>
        </Reveal>

        <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {connect.channels.map((channel) => {
            const active = selectedTopic === channel.topic;
            return (
              <StaggerItem key={channel.title} className="h-full">
                <button
                  type="button"
                  onClick={() => handleChannelPick(channel.topic)}
                  className={`glass-mid glass-mid-interactive flex h-full w-full flex-col justify-between rounded-[18px] p-6 text-left ${
                    active ? "ring-2 ring-accent/50" : ""
                  }`}
                >
                  <div>
                    <h3 className="font-serif-display text-[20px] leading-snug text-ink-primary">
                      {channel.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {channel.description}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-semibold text-accent">
                    Select enquiry &rarr;
                  </span>
                </button>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* Section 03 — Contact Form & Headquarters */}
      <section
        id="contact-form-section"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-16 pt-8 sm:px-6 lg:px-8"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="glass-mid rounded-[22px] p-6 sm:p-8">
              <div className="relative mb-5 aspect-[16/9] w-full overflow-hidden rounded-[14px] border border-white/55">
                <Image
                  src="/images/service-enterprise.jpg"
                  alt="Modern corporate glass towers representing GBS Tech headquarters"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-center"
                />
              </div>

              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                {COMPANY_CONTACT.officeLabel}
              </p>
              <h2 className="mt-1.5 font-serif-display text-2xl text-ink-primary">
                Palatine, Illinois
              </h2>

              <div role="status" aria-live="polite" className="visually-hidden">
                {copiedField === "phone"
                  ? "Phone number copied to clipboard."
                  : copiedField === "email"
                    ? "Email address copied to clipboard."
                    : ""}
              </div>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent">
                    <MapPin aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-medium text-ink-primary">Address</p>
                    <p className="mt-0.5 text-ink-secondary">
                      {COMPANY_CONTACT.addressLine1}
                      <br />
                      {COMPANY_CONTACT.addressLine2}, {COMPANY_CONTACT.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent">
                      <Phone aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-medium text-ink-primary">Phone</p>
                      <a
                        href={COMPANY_CONTACT.phoneHref}
                        className="mt-0.5 inline-block font-medium text-accent hover:underline"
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

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent">
                      <Mail aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-medium text-ink-primary">Email</p>
                      <a
                        href={COMPANY_CONTACT.emailHref}
                        className="mt-0.5 inline-block font-medium text-accent hover:underline"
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

                <div className="flex items-start gap-3.5 border-t border-ink-primary/10 pt-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/45 text-ink-secondary">
                    <Clock aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-medium text-ink-primary">Business Hours</p>
                    <p className="mt-0.5 text-ink-secondary">{COMPANY_CONTACT.hours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/45 text-ink-secondary">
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

          <div className="lg:col-span-7">
            <div className="glass-strong rounded-[24px] p-6 sm:p-8 lg:p-10">
              <div className="mb-6 space-y-1 border-b border-ink-primary/10 pb-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                  {form.eyebrow}
                </p>
                <h2 className="font-serif-display text-3xl text-ink-primary">
                  {form.heading}
                </h2>
                <p className="text-sm text-ink-muted">{form.subtitle}</p>
              </div>

              <ConsultationForm key={selectedTopic} defaultTopic={selectedTopic} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
