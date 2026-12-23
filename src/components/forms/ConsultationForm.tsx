"use client";

import React, { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";
import { useAccessibleFormValidation } from "./useAccessibleValidation";
import { EASE_GLASS } from "@/components/motion/primitives";
import { CONTACT_US_CONTENT } from "@/data/site-content";

const INQUIRY_TOPICS = [
  "Business Enquiries",
  "Technology Consulting & Staffing",
  "Careers & Opportunities",
  "Partnership Enquiries",
] as const;

function normalizeInquiryTopic(raw: string): string {
  const lower = raw.toLowerCase();
  if (lower.includes("career") || lower.includes("opportun")) {
    return "Careers & Opportunities";
  }
  if (lower.includes("partner")) {
    return "Partnership Enquiries";
  }
  if (
    lower.includes("staff") ||
    lower.includes("consult") ||
    lower.includes("sap") ||
    lower.includes("cloud") ||
    lower.includes("devops") ||
    lower.includes("security") ||
    lower.includes("web")
  ) {
    return "Technology Consulting & Staffing";
  }
  return "Business Enquiries";
}

interface ConsultationFormProps {
  defaultTopic?: string;
  compact?: boolean;
  onSuccessClose?: () => void;
}

export function ConsultationForm({
  defaultTopic = "Business Enquiries",
  compact = false,
  onSuccessClose,
}: ConsultationFormProps) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement | null>(null);
  const announcerRef = useAccessibleFormValidation(formRef);

  const [selectedTopic, setSelectedTopic] = useState<string>(() =>
    normalizeInquiryTopic(defaultTopic)
  );
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    topic: string;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    setIsSubmitting(true);
    const data = new FormData(form);
    const fullName = String(data.get("fullName") || "").trim();
    const email = String(data.get("email") || "").trim();
    const topic = String(data.get("topic") || selectedTopic);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({ name: fullName, email, topic });
    }, 300);
  };

  const handleReset = () => {
    setSubmittedData(null);
    formRef.current?.reset();
  };

  const nameId = `${uid}-name`;
  const nameErrorId = `${uid}-name-error`;
  const emailId = `${uid}-email`;
  const emailHintId = `${uid}-email-hint`;
  const emailErrorId = `${uid}-email-error`;
  const companyId = `${uid}-company`;
  const messageId = `${uid}-message`;
  const messageHintId = `${uid}-message-hint`;
  const messageErrorId = `${uid}-message-error`;

  return (
    <div className="relative">
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      <AnimatePresence mode="wait">
        {submittedData ? (
          <motion.div
            key="submitted"
            role="status"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: EASE_GLASS }}
            className="rounded-2xl border border-status-success/30 bg-white/65 p-6 sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-status-success/15 text-status-success">
                <CheckCircle2 aria-hidden="true" className="h-6 w-6" />
              </span>
              <div className="space-y-2">
                <h3 className="font-serif-display text-2xl text-ink-primary">
                  Enquiry received
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  Thank you, <strong className="text-ink-primary">{submittedData.name}</strong>.
                  Your enquiry under{" "}
                  <strong className="text-ink-primary">{submittedData.topic}</strong> is ready to
                  connect to your backend/CRM endpoint ({submittedData.email}).
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={handleReset} className="btn-ghost">
                <RotateCcw aria-hidden="true" className="h-4 w-4" />
                Submit another enquiry
              </button>
              {onSuccessClose ? (
                <button type="button" onClick={onSuccessClose} className="btn-primary">
                  Done
                </button>
              ) : null}
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={compact ? "space-y-4" : "space-y-5"}
          >
            <fieldset className="space-y-2.5">
              <legend className="text-sm font-medium text-ink-primary">
                Enquiry Type
              </legend>
              <div className="flex flex-wrap gap-2">
                {INQUIRY_TOPICS.map((topic) => {
                  const optionId = `${uid}-topic-${topic.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
                  const checked = selectedTopic === topic;
                  return (
                    <div key={topic} className="relative">
                      <input
                        type="radio"
                        id={optionId}
                        name="topic"
                        value={topic}
                        checked={checked}
                        onChange={() => setSelectedTopic(topic)}
                        className="peer visually-hidden"
                      />
                      <label
                        htmlFor={optionId}
                        className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent sm:text-sm ${
                          checked
                            ? "border-accent/40 bg-accent-tint text-accent"
                            : "border-white/60 bg-white/45 text-ink-secondary hover:bg-white/70 hover:text-ink-primary"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 rounded-full ${
                            checked ? "bg-accent" : "bg-ink-subtle/50"
                          }`}
                        />
                        {topic}
                      </label>
                    </div>
                  );
                })}
              </div>
            </fieldset>

            <div className="flex flex-col gap-1.5">
              <label htmlFor={nameId} className="text-sm font-medium text-ink-primary">
                Full Name <span aria-hidden="true" className="text-accent">*</span>
              </label>
              <input
                id={nameId}
                name="fullName"
                type="text"
                required
                minLength={2}
                autoComplete="name"
                data-error={nameErrorId}
                placeholder="Jordan Taylor"
                className="gbs-input min-h-12 w-full rounded-xl border border-ink-primary/15 bg-white/65 px-4 py-3 text-[max(1rem,1em)] text-ink-primary placeholder:text-ink-subtle transition-colors"
              />
              <div id={nameErrorId} className="gbs-field-error items-center gap-1.5 pt-1 text-xs font-medium">
                <span role="img" aria-label="Error">
                  <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                </span>
                <span>Please enter your full name (at least 2 characters).</span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor={emailId} className="text-sm font-medium text-ink-primary">
                Work Email <span aria-hidden="true" className="text-accent">*</span>
              </label>
              <span id={emailHintId} className="text-xs text-ink-muted">
                Format: name@company.com
              </span>
              <input
                id={emailId}
                name="email"
                type="email"
                inputMode="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-describedby={emailHintId}
                data-error={emailErrorId}
                placeholder="jordan@company.com"
                className="gbs-input min-h-12 w-full rounded-xl border border-ink-primary/15 bg-white/65 px-4 py-3 text-[max(1rem,1em)] text-ink-primary placeholder:text-ink-subtle transition-colors"
              />
              <div id={emailErrorId} className="gbs-field-error items-center gap-1.5 pt-1 text-xs font-medium">
                <span role="img" aria-label="Error">
                  <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                </span>
                <span>Enter a valid email address in the format name@company.com.</span>
              </div>
            </div>

            {!compact ? (
              <div className="flex flex-col gap-1.5">
                <label htmlFor={companyId} className="text-sm font-medium text-ink-primary">
                  Organization / Company
                </label>
                <input
                  id={companyId}
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Acme Corporation"
                  className="min-h-12 w-full rounded-xl border border-ink-primary/15 bg-white/65 px-4 py-3 text-[max(1rem,1em)] text-ink-primary placeholder:text-ink-subtle transition-colors"
                />
              </div>
            ) : null}

            <div className="flex flex-col gap-1.5">
              <label htmlFor={messageId} className="text-sm font-medium text-ink-primary">
                Requirements or Message{" "}
                <span aria-hidden="true" className="text-accent">*</span>
              </label>
              <span id={messageHintId} className="text-xs text-ink-muted">
                Share a few details about your requirements, and our team will connect with you.
              </span>
              <textarea
                id={messageId}
                name="message"
                required
                minLength={10}
                rows={compact ? 3 : 4}
                aria-describedby={messageHintId}
                data-error={messageErrorId}
                placeholder="Tell us about your project goals, timeline, or staffing needs..."
                className="gbs-input min-h-24 w-full resize-y rounded-xl border border-ink-primary/15 bg-white/65 px-4 py-3 text-[max(1rem,1em)] text-ink-primary placeholder:text-ink-subtle transition-colors"
              />
              <div id={messageErrorId} className="gbs-field-error items-center gap-1.5 pt-1 text-xs font-medium">
                <span role="img" aria-label="Error">
                  <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                </span>
                <span>Please provide a brief overview (at least 10 characters).</span>
              </div>
            </div>

            <div className="pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full disabled:opacity-70"
              >
                <span>
                  {isSubmitting ? "Submitting..." : CONTACT_US_CONTENT.form.submitLabel}
                </span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
