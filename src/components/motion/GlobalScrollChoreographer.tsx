"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getGsap } from "@/lib/gsap";

/**
 * Site-wide GSAP ScrollTrigger choreographer keyed by route so every page
 * (homepage + all inner pages) animates headings, cards, and media dramatically while scrolling.
 */
export function GlobalScrollChoreographer() {
  const pathname = usePathname();

  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();

    let ctx: gsap.Context | null = null;
    const raf = window.requestAnimationFrame(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ctx = gsap.context(() => {
          // 1. Kinetic masked sweep on section headings (skip hero & custom scrubbed headings)
          const headings = gsap.utils.toArray<HTMLElement>(
            "main h2:not(.no-gsap-text)"
          );
          headings.forEach((h2) => {
            if (h2.closest("[role='tabpanel']")) return;
            gsap.fromTo(
              h2,
              {
                y: 44,
                opacity: 0,
                clipPath: "inset(0% 0% 40% 0%)",
              },
              {
                y: 0,
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.85,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: h2,
                  start: "top 88%",
                  once: true,
                },
              }
            );
          });

          // 2. Dramatic batched 3D tilt-lift entrance on interactive glass cards across all pages
          const cards = gsap.utils.toArray<HTMLElement>(
            "main .glass-mid-interactive"
          ).filter((el) => !el.closest(".gsap-why-col-a, .gsap-why-col-b, .gsap-bento-lead"));

          if (cards.length > 0) {
            gsap.set(cards, { transformPerspective: 1100 });
            ScrollTrigger.batch(cards, {
              start: "top 90%",
              once: true,
              onEnter: (batch) =>
                gsap.fromTo(
                  batch,
                  { y: 54, opacity: 0, rotateX: 9, scale: 0.96 },
                  {
                    y: 0,
                    opacity: 1,
                    rotateX: 0,
                    scale: 1,
                    duration: 0.8,
                    stagger: 0.08,
                    ease: "power3.out",
                    clearProps: "transform",
                  }
                ),
            });
          }

          // 3. Subtle kinetic counter-slide on eyebrow labels
          const eyebrows = gsap.utils.toArray<HTMLElement>(
            "main section p.uppercase"
          );
          eyebrows.forEach((el) => {
            if (el.closest("header, footer, [role='tabpanel']")) return;
            gsap.fromTo(
              el,
              { x: -18, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 0.6,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: el,
                  start: "top 92%",
                  once: true,
                },
              }
            );
          });
        });

        ScrollTrigger.refresh();
      });
    });

    return () => {
      window.cancelAnimationFrame(raf);
      ctx?.revert();
      mm.revert();
    };
  }, [pathname]);

  return null;
}
