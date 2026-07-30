import { Metadata } from 'next';
import SkeletonImage from '@/components/ui/SkeletonImage';
import Link from 'next/link';
import Breadcrumb from '@/components/ui/Breadcrumb';
import SectionTitle from '@/components/ui/SectionTitle';
import { FLEET_UNITS, FLEET_FEATURES } from '@/data/fleet';
import { getWhatsAppUrl } from '@/data/site';

export const metadata: Metadata = {
  title: 'Armada Kami | Jago Towing',
  description: 'Kenali kekuatan utama Jago Towing. Armada truk derek Isuzu Elf NMR kami selalu siap sedia 24 jam dengan fasilitas terbaik.',
};

export default function ArmadaPage() {
  return (
    <main className="min-h-screen bg-jago-black text-jago-text pt-24 pb-12">
      {/* Header Section */}
      <section className="container-jago mb-12">
        <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Armada' }]} />
        <div className="mt-8">
          <SectionTitle title="Armada Jago Towing" subtitle="Kekuatan Utama" />
          <p className="mt-6 text-jago-text-secondary max-w-3xl leading-relaxed text-body-lg">
            Keandalan layanan kami didukung penuh oleh armada tangguh dan terawat. Kami melakukan perawatan rutin pada setiap unit untuk memastikan keamanan dan kecepatan saat melayani Anda di jalan raya, kapan pun siang maupun malam.
          </p>
        </div>
      </section>

      {/* Fleet Showcase */}
      <section className="container-jago mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FLEET_UNITS.map((fleet) => (
            <div key={fleet.id} className="card-jago overflow-hidden flex flex-col group">
              <div className="relative h-64 w-full">
                <SkeletonImage
                  src={fleet.image}
                  alt={fleet.title}
                  fill
                  className="object-cover transform-gpu transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="p-6 flex flex-col gap-4">
                <h3 className="text-title-lg font-bold font-heading uppercase text-jago-text">
                  {fleet.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-primary-container/20 text-primary-container px-3 py-1 text-label-sm font-medium rounded-sm border border-primary-container/30">
                    Siap 24 Jam
                  </span>
                  <span className="bg-[#2A2A2A] text-jago-text-secondary px-3 py-1 text-label-sm font-medium rounded-sm border border-jago-border">
                    GPS Equipped
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fasilitas Armada */}
      <section className="container-jago mb-24">
        <SectionTitle title="Fasilitas Standar Armada" subtitle="Kelengkapan Unit" className="mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mt-12 card-jago p-8 md:p-12">
          {FLEET_FEATURES.map((fasilitas, index) => (
            <div key={index} className="flex gap-4">
              <div className="mt-1 flex-shrink-0">
                <svg
                  className="w-6 h-6 text-primary-container"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
              <div>
                <h4 className="text-title-md font-bold font-heading text-jago-text mb-2">
                  {fasilitas.title}
                </h4>
                <p className="text-body-md text-jago-text-secondary">
                  {fasilitas.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-jago text-center">
        <div className="bg-gradient-to-br from-jago-card to-[#1F1414] border border-jago-border rounded-2xl p-12 max-w-4xl mx-auto flex flex-col items-center">
          <h2 className="text-headline-sm md:text-headline-md font-heading font-bold uppercase text-jago-text mb-4">
            Butuh Armada Sekarang?
          </h2>
          <p className="text-jago-text-secondary text-body-lg mb-8 max-w-xl">
            Tim Jago Towing siap menjemput dan mengevakuasi kendaraan Anda kapan saja. Hubungi kami sekarang untuk mendapatkan bantuan secepatnya.
          </p>
          <a href={getWhatsAppUrl('Halo Jago Towing, saya butuh armada sekarang.')} className="btn-primary inline-flex items-center gap-2">
            Hubungi Kami
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </section>
    </main>
  );
}
