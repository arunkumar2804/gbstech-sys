import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import { SITE_META } from "@/data/site-content";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ScrollCurveStrip } from "@/components/motion/ScrollCurveStrip";
import { GlobalScrollChoreographer } from "@/components/motion/GlobalScrollChoreographer";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: SITE_META.defaultTitle,
    template: `%s | ${SITE_META.legalName}`,
  },
  description: SITE_META.defaultDescription,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmSerif.variable} h-full antialiased`}
    >
      <head>
        <meta name="color-scheme" content="light" />
      </head>
      <body className="flex min-h-full flex-col text-ink-primary selection:bg-accent-tint selection:text-accent">
        <MotionProvider>
          <a
            href="#main-content"
            className="visually-hidden fixed left-4 top-4 z-50 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-white shadow-lg"
          >
            Skip to main content
          </a>

          <SiteHeader />

          <main
            id="main-content"
            tabIndex={-1}
            className="relative z-0 flex-1 overflow-x-clip outline-none"
          >
            <GlobalScrollChoreographer />
            <ScrollCurveStrip />
            {children}
          </main>

          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
