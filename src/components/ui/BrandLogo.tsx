import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  showTagline?: boolean;
  className?: string;
}

/**
 * Official GBSTech logo mark and wordmark rendered across header, drawer, and footer.
 */
export function BrandLogo({ showTagline = false, className = "" }: BrandLogoProps) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <Image
        src="/images/gbs-logo.png"
        alt="GBSTech"
        width={614}
        height={164}
        priority
        className={showTagline ? "h-9 w-auto object-contain" : "h-7 w-auto object-contain sm:h-8"}
      />
      {showTagline ? (
        <span className="mt-1.5 text-[11px] font-medium text-ink-muted">
          The Leader in IT Consulting
        </span>
      ) : null}
    </span>
  );
}
