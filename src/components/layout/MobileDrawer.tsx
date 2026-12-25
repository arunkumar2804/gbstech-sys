"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Mail, Phone, X } from "lucide-react";
import { COMPANY_CONTACT, NAVIGATION_ITEMS } from "@/data/site-content";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { DomainIcon } from "@/components/ui/IconMap";
import { useConsultationModal } from "@/components/providers/ConsultationContext";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();
  const { openConsultation } = useConsultationModal();
  const [servicesExpanded, setServicesExpanded] = useState(true);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Site navigation"
      onClick={handleBackdropClick}
      className="native-dialog fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-ink-primary"
    >
      <div className="flex h-full justify-end p-3">
        <div
          ref={sheetRef}
          className="flex h-full w-[min(86dvw,22rem)] flex-col overflow-y-auto rounded-[24px] border border-white/75 bg-white/85 p-6 shadow-2xl backdrop-blur-xl"
        >
          <div className="flex items-center justify-between border-b border-ink-primary/10 pb-4">
            <Link href="/" onClick={onClose} className="inline-flex items-center rounded-lg">
              <BrandLogo />
            </Link>
            <button
              type="button"
              autoFocus
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/60 text-ink-secondary hover:text-ink-primary"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-6 flex-1">
            <ul className="space-y-1.5">
              {NAVIGATION_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                if (item.children) {
                  return (
                    <li key={item.href} className="rounded-2xl bg-white/50 p-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          href={item.href}
                          onClick={onClose}
                          aria-current={isActive ? "page" : undefined}
                          className={`flex min-h-11 flex-1 items-center rounded-xl px-3.5 py-2 text-base font-medium ${
                            isActive ? "bg-accent-tint text-accent" : "text-ink-primary"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          aria-expanded={servicesExpanded}
                          aria-controls="mobile-services-submenu"
                          aria-label={
                            servicesExpanded ? "Collapse services list" : "Expand services list"
                          }
                          onClick={() => setServicesExpanded((v) => !v)}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-ink-muted hover:text-ink-primary"
                        >
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-4 w-4 transition-transform duration-200 ${
                              servicesExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>

                      {servicesExpanded ? (
                        <ul id="mobile-services-submenu" className="mt-1 space-y-1 px-1 pb-1">
                          {item.children.map((sub) => (
                            <li key={sub.href}>
                              <Link
                                href={sub.href}
                                onClick={onClose}
                                className="flex min-h-10 items-center gap-3 rounded-xl px-3 py-2 text-sm text-ink-secondary hover:bg-white/60 hover:text-ink-primary"
                              >
                                <DomainIcon
                                  name={sub.icon}
                                  className="h-4 w-4 shrink-0 text-accent"
                                />
                                <span>{sub.label}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-12 items-center rounded-xl px-4 py-2.5 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-accent-tint text-accent"
                          : "text-ink-primary hover:bg-white/60"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-6 space-y-4 border-t border-ink-primary/10 pt-5">
            <button
              type="button"
              onClick={() => {
                onClose();
                openConsultation();
              }}
              className="btn-primary w-full"
            >
              <span>Schedule Consultation</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>

            <div className="space-y-2 rounded-2xl bg-white/55 p-4 text-xs text-ink-secondary">
              <a
                href={COMPANY_CONTACT.phoneHref}
                className="flex items-center gap-2 font-medium text-ink-primary hover:text-accent"
              >
                <Phone aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                {COMPANY_CONTACT.phoneDisplay}
              </a>
              <a
                href={COMPANY_CONTACT.emailHref}
                className="flex items-center gap-2 font-medium text-ink-primary hover:text-accent"
              >
                <Mail aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                {COMPANY_CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
