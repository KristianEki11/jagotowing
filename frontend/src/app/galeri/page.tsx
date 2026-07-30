import { Metadata } from 'next';
import Breadcrumb from '@/components/ui/Breadcrumb';
import SectionTitle from '@/components/ui/SectionTitle';
import GalleryGrid from '@/components/ui/GalleryGrid';

export const metadata: Metadata = {
  title: 'Galeri Operasional | Jago Towing',
  description: 'Galeri foto operasional Jago Towing - Layanan derek dan towing 24 jam terpercaya.',
};

export default function GaleriPage() {
  const breadcrumbItems = [
    { label: 'Beranda', href: '/' },
    { label: 'Galeri' },
  ];

  return (
    <main className="min-h-screen bg-jago-black pt-24 pb-16">
      <div className="container-jago">
        <Breadcrumb items={breadcrumbItems} />
        
        <div className="mt-8 mb-12">
          <SectionTitle 
            title="Galeri Operasional" 
            subtitle="Dokumentasi layanan towing dan derek profesional kami di lapangan."
            align="center"
          />
        </div>

        <GalleryGrid />
      </div>
    </main>
  );
}
