"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOME_CONTENT } from "@/data/site-content";
import { Reveal } from "@/components/motion/primitives";

/**
 * Centered Jimo Enterprise Ecosystem & Delivery Outcomes Band.
 */
export function TechExpertiseSection() {
  const { technologyExpertise } = HOME_CONTENT;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Reveal>
        <div className="glass-strong rounded-[28px] p-7 sm:p-10 lg:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
              {technologyExpertise.eyebrow}
            </p>
            <h2 className="mt-3 font-serif-display text-[clamp(28px,3.8vw,42px)] leading-[1.15] tracking-[-0.02em] text-ink-primary">
              {technologyExpertise.headingLead}{" "}
              <em className="italic">{technologyExpertise.headingItalic}</em>
            </h2>
            <p className="mx-auto mt-3.5 max-w-[54ch] text-[14.5px] leading-[1.7] text-ink-secondary sm:text-[15.5px]">
              {technologyExpertise.subtitle}
            </p>
          </div>

          <div className="mt-8 grid items-center gap-7 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] border border-white/65 shadow-sm">
                <Image
                  src="/images/ref-hero-backdrop.jpg"
                  alt="Integrated cloud, database, security, and analytics technology platforms"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <ul className="flex flex-wrap gap-2.5">
                {technologyExpertise.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="glass-light rounded-full px-4 py-2 text-sm font-medium text-ink-primary"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link href="/services" className="btn-accent-ghost">
                  <span>View All Capabilities</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <Link
                  href="/careers"
                  className="text-sm font-medium text-ink-secondary underline-offset-4 hover:text-ink-primary hover:underline"
                >
                  Explore Technology Careers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
