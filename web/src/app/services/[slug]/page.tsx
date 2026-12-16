import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { getServiceDetail, serviceDetails } from "@/data/serviceDetails";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceDetails.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const service = getServiceDetail((await params).slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
  };
}

export default async function ServicePage({ params }: PageProps) {
  const service = getServiceDetail((await params).slug);
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
