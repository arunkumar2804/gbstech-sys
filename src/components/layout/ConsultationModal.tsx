"use client";

import React, { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { useConsultationModal } from "@/components/providers/ConsultationContext";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { COMPANY_CONTACT } from "@/data/site-content";

export function ConsultationModal() {
  const { dialogRef, initialTopic, closeConsultation } = useConsultationModal();
  const titleId = useId();
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      closeConsultation();
    };

    dialog.addEventListener("close", handleClose);

    const supportsClosedBy = "closedBy" in HTMLDialogElement.prototype;
    if (!supportsClosedBy) {
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };

      const onPointerDown = (e: PointerEvent) => {
        pressedOutsideRef.current = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutsideRef.current && isOutside(e)) {
          dialog.close();
        }
        pressedOutsideRef.current = false;
      };

      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);

      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, [dialogRef, closeConsultation]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="native-dialog m-auto w-[min(92dvw,38rem)] max-h-[90dvh] overflow-y-auto rounded-[24px] border border-white/80 bg-[#f6f3ec]/95 p-0 text-ink-primary shadow-2xl backdrop-blur-xl"
    >
      <div className="p-6 sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-ink-primary/10 pb-5">
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
              Schedule a Consultation
            </p>
            <h1 id={titleId} className="font-serif-display text-3xl text-ink-primary">
              Speak with our team
            </h1>
            <p className="text-sm text-ink-muted">
              Palatine, Illinois office: {COMPANY_CONTACT.phoneDisplay}
            </p>
          </div>

          <button
            type="button"
            autoFocus
            onClick={closeConsultation}
            aria-label="Close consultation dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/60 text-ink-secondary hover:text-ink-primary"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <ConsultationForm
          key={initialTopic}
          defaultTopic={initialTopic}
          compact
          onSuccessClose={closeConsultation}
        />
      </div>
    </dialog>
  );
}
