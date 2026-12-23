import type { Metadata } from "next";
import { PAGE_SEO } from "@/data/site-content";
import { ContactClient } from "@/components/pages/ContactClient";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_SEO.contactUs.title,
  },
  description: PAGE_SEO.contactUs.description,
};

export default function ContactUsPage() {
  return <ContactClient />;
}
