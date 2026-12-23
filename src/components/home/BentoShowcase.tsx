"use client";

import React from "react";
import { CheckCircle2, Layers } from "lucide-react";
import { HOME_CONTENT } from "@/data/site-content";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/primitives";

/**
 * Section 04 — Business Transformation rendered in the Asymmetric Glassmorphism Bento Grid.
 */
export function BentoShowcase() {
  const { transformation } = HOME_CONTENT;
  const [p1, p2, p3, p4] = transformation.pillars;

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
            {transformation.eyebrow}
          </p>
          <h2 className="mt-3 font-serif-display text-[clamp(28px,4vw,44px)] leading-[1.15] tracking-[-0.02em] text-ink-primary">
            {transformation.headingLead}{" "}
            <em className="italic">{transformation.headingItalic}</em>
          </h2>
          <p className="mt-3 text-[15px] font-medium text-ink-primary">
            {transformation.lead}
          </p>
          <p className="mx-auto mt-2 max-w-[58ch] text-[14.5px] leading-[1.7] text-ink-muted">
            {transformation.body}
          </p>
        </div>
      </Reveal>

      <StaggerContainer className="mt-10 grid gap-4 lg:grid-cols-[1.4fr_1fr_1fr] lg:grid-rows-[auto_auto]">
        {/* Card 1 (Tall Left): Modernize with confidence + Animated Bar Chart */}
        <StaggerItem className="lg:row-span-2">
          <article className="glass-mid glass-mid-interactive flex h-full flex-col justify-between rounded-[22px] p-6 sm:p-7">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-accent">
                Modernization
              </p>
              <h3 className="mt-2 font-serif-display text-[22px] leading-[1.25] text-ink-primary">
                {p1.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-secondary">
                {p1.description}
              </p>
            </div>

            <div className="my-7 rounded-[14px] bg-white/30 p-4">
              <div className="flex h-32 items-end justify-between gap-2.5">
                {transformation.velocityBars.map((bar, idx) => (
                  <div
                    key={bar.label}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <div
                      className="spend-bar w-full rounded-t-md"
                      style={
                        {
                          height: `${bar.heightPercent}%`,
                          backgroundColor: bar.active
                            ? "#6B4EFF"
                            : "rgba(26,46,31,0.16)",
                          "--bar-delay": `${0.35 + idx * 0.06}s`,
                        } as React.CSSProperties
                      }
                    />
                    <span className="text-[11px] font-medium text-ink-muted">
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-light flex items-center gap-3 rounded-[12px] p-3.5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-tint text-accent">
                <Layers aria-hidden="true" className="h-4 w-4" />
              </span>
              <p className="text-xs leading-snug text-ink-secondary">
                Connecting infrastructure, enterprise applications, and talent across your
                organization.
              </p>
            </div>
          </article>
        </StaggerItem>

        {/* Card 2 (Top Middle): Operate with greater efficiency + Progress Bars */}
        <StaggerItem>
          <article className="glass-mid glass-mid-interactive flex h-full flex-col justify-between rounded-[18px] p-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-accent">
                Efficiency
              </p>
              <h3 className="mt-2 font-serif-display text-[20px] leading-[1.25] text-ink-primary">
                {p2.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-secondary">
                {p2.description}
              </p>
            </div>

            <ul className="mt-5 space-y-3">
              {[p2, p3, p4].map((item, idx) => (
                <li key={item.title} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="truncate pr-2 font-medium text-ink-secondary">
                      {item.title.replace(".", "")}
                    </span>
                    <span className="font-semibold text-ink-primary">{item.percentage}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-ink-primary/8">
                    <div
                      className="goal-fill h-full rounded-full"
                      style={
                        {
                          width: `${item.percentage}%`,
                          backgroundColor: item.color,
                          "--goal-delay": `${0.4 + idx * 0.1}s`,
                        } as React.CSSProperties
                      }
                    />
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </StaggerItem>

        {/* Card 3 (Top Right): Innovate with purpose + Light-Glass Highlights */}
        <StaggerItem>
          <article className="glass-mid glass-mid-interactive flex h-full flex-col justify-between rounded-[18px] p-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-accent">
                Innovation
              </p>
              <h3 className="mt-2 font-serif-display text-[20px] leading-[1.25] text-ink-primary">
                {p3.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-secondary">
                {p3.description}
              </p>
            </div>

            <div className="mt-5 space-y-2.5">
              <div className="glass-light flex items-start gap-2.5 rounded-[12px] p-3">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-data-green"
                />
                <p className="text-xs leading-snug text-ink-primary">
                  Aligned with strategic business objectives
                </p>
              </div>
              <div className="glass-light flex items-start gap-2.5 rounded-[12px] p-3">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                />
                <p className="text-xs leading-snug text-ink-primary">
                  Simplifies operations &amp; strengthens performance
                </p>
              </div>
            </div>
          </article>
        </StaggerItem>

        {/* Card 4 (Bottom Wide): Build for the future + SVG Trend Curve */}
        <StaggerItem className="lg:col-span-2">
          <article className="glass-mid glass-mid-interactive grid h-full items-center gap-6 rounded-[18px] p-6 sm:grid-cols-12">
            <div className="space-y-2 sm:col-span-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-accent">
                Longevity
              </p>
              <h3 className="font-serif-display text-[22px] leading-[1.25] text-ink-primary">
                {p4.title}
              </h3>
              <p className="text-[14px] leading-relaxed text-ink-secondary">
                {p4.description}
              </p>
            </div>

            <div className="rounded-[14px] bg-white/30 p-4 sm:col-span-5">
              <svg
                viewBox="0 0 260 96"
                fill="none"
                role="img"
                aria-label="Long-term digital foundation trajectory"
                className="h-24 w-full"
              >
                <defs>
                  <linearGradient id="gbsTrendFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6B4EFF" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#6B4EFF" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M8 78 C 52 72, 74 52, 118 48 C 156 44, 188 22, 252 12 L 252 90 L 8 90 Z"
                  fill="url(#gbsTrendFill)"
                />
                <path
                  d="M8 78 C 52 72, 74 52, 118 48 C 156 44, 188 22, 252 12"
                  stroke="#6B4EFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="118" cy="48" r="4" fill="#3AB07A" />
                <circle cx="252" cy="12" r="4.5" fill="#6B4EFF" />
              </svg>
            </div>
          </article>
        </StaggerItem>
      </StaggerContainer>
    </section>
  );
}
