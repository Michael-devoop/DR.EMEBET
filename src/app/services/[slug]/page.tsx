import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/features/services/ServiceDetailPage";
import {
  getRelatedServices,
  getServiceBySlug,
  getServices,
} from "@/features/services/queries";

export function generateStaticParams() {
  return getServices().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.summary,
    openGraph: {
      title: service.title,
      description: service.summary,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function ServiceRoute({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <ServiceDetailPage
      service={service}
      related={getRelatedServices(service)}
    />
  );
}
