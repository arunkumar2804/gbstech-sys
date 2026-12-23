import type { Metadata } from "next";
import { PAGE_SEO } from "@/data/site-content";
import { ServicesCatalogClient } from "@/components/pages/ServicesCatalogClient";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_SEO.services.title,
  },
  description: PAGE_SEO.services.description,
};

export default function ServicesPage() {
  return <ServicesCatalogClient />;
}
