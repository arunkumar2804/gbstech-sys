import type { Metadata } from "next";
import { PAGE_SEO } from "@/data/site-content";
import { AboutClient } from "@/components/pages/AboutClient";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_SEO.aboutUs.title,
  },
  description: PAGE_SEO.aboutUs.description,
};

export default function AboutUsPage() {
  return <AboutClient />;
}
