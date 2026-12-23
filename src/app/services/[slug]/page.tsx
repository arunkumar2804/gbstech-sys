import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICE_DETAILS } from "@/data/site-content";
import { ServiceDetailClient } from "@/components/pages/ServiceDetailClient";

export function generateStaticParams() {
  return SERVICE_DETAILS.map((srv) => ({
    slug: srv.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_DETAILS.find((s) => s.slug === slug);
  if (!service) {
    return {};
  }

  return {
    title: {
      absolute: service.seoTitle,
    },
    description: service.metaDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_DETAILS.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  return <ServiceDetailClient service={service} />;
}
