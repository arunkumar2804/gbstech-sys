"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronDown, Menu } from "lucide-react";
import { NAVIGATION_ITEMS } from "@/data/site-content";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { DomainIcon } from "@/components/ui/IconMap";
import { MobileDrawer } from "@/components/layout/MobileDrawer";
import { ScrollProgressRail } from "@/components/motion/ScrollProgressRail";

/**
 * Centered Floating Glass Pill Navigation (max-width 860px, sticky top 18px)
 * reinforcing the three-layer Glassmorphism depth model.
 */
export function SiteHeader() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownContainerRef = useRef<HTMLLIElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handlePointerEnter = (e: React.PointerEvent<HTMLLIElement>) => {
    if (
      e.pointerType !== "touch" &&
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover)").matches
    ) {
      setServicesOpen(true);
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLLIElement>) => {
    if (e.pointerType !== "touch") {
      setServicesOpen(false);
    }
  };

  const handleDropdownBlur = (e: React.FocusEvent<HTMLLIElement>) => {
    const nextFocused = e.relatedTarget as Node | null;
    if (
      nextFocused &&
      dropdownContainerRef.current &&
      !dropdownContainerRef.current.contains(nextFocused)
    ) {
      setServicesOpen(false);
    }
  };

  const handleDropdownKeyDown = (e: React.KeyboardEvent<HTMLLIElement>) => {
    if (e.key === "Escape" && servicesOpen) {
      e.preventDefault();
      setServicesOpen(false);
      triggerRef.current?.focus();
    }
  };

  return (
    <>
      <header className="sticky top-[14px] z-40 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <nav
          aria-label="Primary"
          className="glass-strong flex w-full items-center justify-between gap-4 rounded-full px-4 py-2.5 sm:px-5"
        >
          <Link
            href="/"
            aria-label="GBSTech Incorporated — Home"
            className="inline-flex shrink-0 items-center rounded-full px-1 transition-opacity hover:opacity-85"
          >
            <BrandLogo />
          </Link>

          <ul className="hidden items-center gap-0.5 md:flex">
            {NAVIGATION_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.children) {
                return (
                  <li
                    key={item.href}
                    ref={dropdownContainerRef}
                    onPointerEnter={handlePointerEnter}
                    onPointerLeave={handlePointerLeave}
                    onBlur={handleDropdownBlur}
                    onKeyDown={handleDropdownKeyDown}
                    className="relative"
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`relative inline-flex min-h-9 items-center rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors ${
                          isActive
                            ? "font-semibold text-ink-primary"
                            : "text-ink-muted hover:bg-white/50 hover:text-ink-primary"
                        }`}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="activeNavPill"
                            transition={{ type: "spring", stiffness: 360, damping: 32 }}
                            className="absolute inset-0 -z-10 rounded-full bg-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_8px_rgba(26,46,31,0.06)]"
                          />
                        ) : null}
                        {item.label}
                      </Link>
                      <button
                        ref={triggerRef}
                        type="button"
                        aria-expanded={servicesOpen}
                        aria-controls="desktop-services-dropdown"
                        aria-label="Toggle services submenu"
                        onClick={() => setServicesOpen((prev) => !prev)}
                        className="inline-flex h-7 w-6 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-white/50 hover:text-ink-primary"
                      >
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            servicesOpen ? "rotate-180 text-accent" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {servicesOpen ? (
                      <div
                        id="desktop-services-dropdown"
                        className="absolute left-0 top-full pt-3"
                      >
                        <div className="w-[22rem] rounded-[20px] border border-white/75 bg-white/85 p-2 shadow-xl backdrop-blur-xl">
                          <div className="flex items-center justify-between border-b border-ink-primary/10 px-3 py-2">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                              Core Practices
                            </span>
                            <Link
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              className="text-xs font-medium text-ink-primary hover:text-accent hover:underline"
                            >
                              View all
                            </Link>
                          </div>
                          <ul className="mt-1 space-y-0.5">
                            {item.children.map((sub) => (
                              <li key={sub.href}>
                                <Link
                                  href={sub.href}
                                  onClick={() => setServicesOpen(false)}
                                  className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-white/70"
                                >
                                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-tint text-accent">
                                    <DomainIcon name={sub.icon} className="h-4 w-4" />
                                  </span>
                                  <span>
                                    <span className="block text-sm font-medium text-ink-primary">
                                      {sub.label}
                                    </span>
                                    <span className="mt-0.5 block text-xs leading-snug text-ink-muted">
                                      {sub.description}
                                    </span>
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : null}
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative inline-flex min-h-9 items-center rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors ${
                      isActive
                        ? "font-semibold text-ink-primary"
                        : "text-ink-muted hover:bg-white/50 hover:text-ink-primary"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_8px_rgba(26,46,31,0.06)]"
                      />
                    ) : null}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/contact-us"
              className="btn-primary !min-h-9 !rounded-full !px-4 !py-2 !text-[13px]"
            >
              Get Started
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/65 bg-white/45 text-ink-primary transition-colors hover:bg-white/65 md:hidden"
            >
              <Menu aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </nav>
        <ScrollProgressRail />
      </header>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
