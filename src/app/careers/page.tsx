import type { Metadata } from "next";
import { PAGE_SEO } from "@/data/site-content";
import { CareersClient } from "@/components/pages/CareersClient";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_SEO.careers.title,
  },
  description: PAGE_SEO.careers.description,
};

export default function CareersPage() {
  return <CareersClient />;
}
