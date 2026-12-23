import React from "react";

interface BrandLogoProps {
  showTagline?: boolean;
  className?: string;
}

/**
 * Quiet-luxury editorial wordmark using DM Serif Display with italic violet accent.
 */
export function BrandLogo({ showTagline = false, className = "" }: BrandLogoProps) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className="font-serif-display text-[20px] tracking-tight text-ink-primary">
        GBS <em className="italic text-accent">Tech</em>
      </span>
      {showTagline ? (
        <span className="mt-1 text-[11px] font-medium text-ink-muted">
          The Leader in IT Consulting
        </span>
      ) : null}
    </span>
  );
}
