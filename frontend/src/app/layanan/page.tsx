import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/ui/Breadcrumb';
import SectionTitle from '@/components/ui/SectionTitle';
import ServiceCard from '@/components/ui/ServiceCard';
import { SERVICES } from '@/data/services';

export const metadata: Metadata = {
  title: 'Layanan Kami | Jago Towing',
  description: 'Berbagai layanan towing dan derek profesional dari Jago Towing untuk berbagai kebutuhan kendaraan Anda.',
};

export default function LayananPage() {
  return (
    <main className="min-h-screen bg-jago-black pb-20">
      <div className="container-jago pt-32 pb-12">
        <Breadcrumb 
          items={[
            { label: 'Beranda', href: '/' },
            { label: 'Layanan' }
          ]} 
        />
      </div>

      <section className="container-jago section-padding">
        <SectionTitle title="Layanan Kami" subtitle="Pilih Layanan" className="mb-12" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <ServiceCard 
              key={index}
              title={service.cardTitle}
              description={service.description}
              href={`/layanan/${service.slug}`}
              imageSrc={service.image}
            />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="container-jago section-padding">
        <div className="bg-jago-card border border-jago-border rounded-xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-headline-md md:text-headline-lg font-heading font-bold uppercase text-white mb-2">Butuh Bantuan Darurat?</h2>
            <p className="text-jago-text-variant text-body-lg font-body">Tim kami siap membantu Anda 24 jam sehari, 7 hari seminggu.</p>
          </div>
          <Link href="/hubungi-kami" className="inline-flex items-center justify-center bg-primary-container text-white font-bold uppercase tracking-wider px-8 py-4 rounded hover:bg-[#b01e1e] transition-colors">
            Hubungi Kami
          </Link>
        </div>
      </section>
    </main>
  );
}
