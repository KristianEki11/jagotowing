import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceDetailPage from '@/components/services/ServiceDetailPage';
import { getService, SERVICES } from '@/data/services';

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return { title: 'Layanan Tidak Ditemukan' };
  }

  return {
    title: service.title,
    description: service.metadataDescription,
    alternates: { canonical: `/layanan/${service.slug}` },
    openGraph: {
      title: `${service.title} | Jago Towing`,
      description: service.metadataDescription,
      images: [{ url: service.image }],
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailPage service={service} />;
}
