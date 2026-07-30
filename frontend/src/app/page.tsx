'use client';

import { HOME_FEATURES, TESTIMONIALS } from '@/data/home';
import { FLEET_UNITS } from '@/data/fleet';
import { SERVICES } from '@/data/services';
import SectionTitle from '@/components/ui/SectionTitle';
import ServiceCard from '@/components/ui/ServiceCard';
import StatsBar from '@/components/ui/StatsBar';
import SkeletonImage from '@/components/ui/SkeletonImage';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getWhatsAppUrl } from '@/data/site';
import { assetUrl } from '@/lib/assets';

const ICONS: Record<string, React.ReactNode> = {
  verified: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  gps: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  ),
  speed: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  fleet: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H18.75M2.25 14.25h1.5m0 0h12.75M3.75 14.25V5.25A1.125 1.125 0 014.875 4.125h9a1.125 1.125 0 011.125 1.125v4.5m-12.75 4.5h12.75m0 0V9.75m0 4.5h2.25m0 0l1.5-3h2.25" />
    </svg>
  ),
  price: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
    </svg>
  ),
};

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Home() {
  return (
    <main className="min-h-screen bg-jago-black text-on-surface">
      {/* 1. Hero Section */}
      <section id="beranda" className="relative min-h-[80vh] md:min-h-[90vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <SkeletonImage 
            src={assetUrl("/assets/foto/ADN02266.jpg")}
            alt="Jago Towing Hero"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-jago-black/70 bg-gradient-to-t from-jago-black via-jago-black/60 to-transparent z-20 pointer-events-none" />
        </div>

        <motion.div 
          className="container-jago relative z-20 text-center flex flex-col items-center gap-6"
          {...fadeInUp}
        >
          <span className="text-primary-container font-bold tracking-widest uppercase text-sm md:text-base">
            Layanan Towing Profesional
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-[64px] lg:text-[80px] font-barlow font-bold uppercase leading-none tracking-tight">
            JAGO <span className="text-primary-container">TOWING</span>
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Layanan Towing 081-227-441-441. Siap melayani derek 24 jam untuk dalam dan luar kota dengan armada terbaik dan terpercaya.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto">
            <a 
              href={getWhatsAppUrl("Halo Jago Towing, saya butuh bantuan towing.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-container text-on-primary px-8 py-4 rounded-md font-bold uppercase tracking-wide hover:bg-primary-container/90 transition-colors w-full sm:w-auto"
            >
              Hubungi Sekarang
            </a>
            <Link 
              href="#layanan" 
              className="bg-transparent border border-on-surface text-on-surface px-8 py-4 rounded-md font-bold uppercase tracking-wide hover:bg-on-surface hover:text-jago-black transition-colors w-full sm:w-auto"
            >
              Lihat Layanan
            </Link>
          </div>
        </motion.div>

        {/* StatsBar Desktop Only */}
        <div className="absolute bottom-0 left-0 right-0 z-30 translate-y-1/2">
          <StatsBar />
        </div>
      </section>

      {/* 2. Layanan Kami */}
      <section id="layanan" className="py-12 md:py-16 lg:py-24 bg-jago-black pt-32">
        <div className="container-jago">
          <motion.div {...fadeInUp}>
            <SectionTitle title="Layanan Kami" subtitle="Solusi Terbaik" accent={true} />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-12">
            {SERVICES.slice(0, 3).map((service, i) => (
              <motion.div key={service.slug} {...fadeInUp} transition={{ duration: 0.6, delay: 0.1 * (i + 1) }}>
                <ServiceCard 
                  title={service.cardTitle} 
                  description={service.description}
                  href={`/layanan/${service.slug}`}
                  imageSrc={service.image}
                  index={`0${i + 1}`}
                />
              </motion.div>
            ))}
          </div>

          {SERVICES[3] && (
            <motion.div 
              className="mt-12 card-jago p-8 relative overflow-hidden group"
              {...fadeInUp}
            >
              <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-30 transition-opacity">
                <SkeletonImage 
                  src={SERVICES[3].image} 
                  alt={SERVICES[3].title} 
                  fill 
                  className="object-cover grayscale"
                />
              </div>
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-headline-sm font-barlow font-bold uppercase text-on-surface">{SERVICES[3].title}</h3>
                  <p className="text-body-md text-on-surface-variant mt-2 max-w-2xl">
                    {SERVICES[3].description}
                  </p>
                </div>
                <Link 
                  href={`/layanan/${SERVICES[3].slug}`} 
                  className="whitespace-nowrap bg-on-surface text-jago-black px-6 py-3 rounded font-bold uppercase tracking-wide hover:bg-primary-container hover:text-on-primary transition-colors"
                >
                  Selengkapnya
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* 3. Mengapa Memilih Kami */}
      <section id="mengapa-kami" className="py-12 md:py-16 lg:py-24 bg-jago-surface">
        <div className="container-jago">
          <motion.div {...fadeInUp}>
            <SectionTitle title="Mengapa Memilih Jasa Kami?" subtitle="Keunggulan" accent={true} />
          </motion.div>

          <motion.div className="mb-12 text-center max-w-3xl mx-auto" {...fadeInUp}>
            <p className="text-body-lg text-on-surface-variant">
              Dengan pengalaman bertahun-tahun di industri towing, kami menggabungkan keahlian teknis, armada terawat, dan komitmen pelayanan yang tak tergoyahkan.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {HOME_FEATURES.map((feature, i) => (
              <motion.div 
                key={feature.title} 
                className="card-jago p-6 flex flex-col items-center text-center hover:border-primary-container transition-colors"
                {...fadeInUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="h-14 w-14 bg-primary-container/10 text-primary-container flex items-center justify-center rounded-full mb-4">
                  {ICONS[feature.icon]}
                </div>
                <h4 className="font-heading text-xl font-bold uppercase mb-2 text-white">{feature.title}</h4>
                <p className="text-sm text-jago-text-variant leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Armada Kami */}
      <section id="armada" className="py-12 md:py-16 lg:py-24 bg-jago-black">
        <div className="container-jago">
          <motion.div {...fadeInUp}>
            <SectionTitle title="Isuzu Elf NMR" subtitle="Armada Kami" accent={true} />
          </motion.div>
          
          <motion.p className="text-center text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-12" {...fadeInUp}>
            Armada utama kami didukung oleh Isuzu Elf NMR tangguh yang secara rutin dirawat untuk memastikan performa optimal dan keamanan kendaraan Anda selama dalam perjalanan.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {FLEET_UNITS.map((unit, i) => (
              <motion.div 
                key={unit.id} 
                className="group relative aspect-[4/3] rounded-lg overflow-hidden border border-jago-border"
                {...fadeInUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <SkeletonImage 
                  src={unit.image}
                  alt={unit.title}
                  fill
                  className="object-cover transform-gpu transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-jago-black/90 via-jago-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500 ease-out" />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                  <h4 className="text-title-md font-barlow font-bold uppercase text-primary-container">{unit.title}</h4>
                  <p className="text-body-sm text-on-surface-variant">Siap Operasional 24 Jam</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Galeri Operasional */}
      <section id="galeri" className="py-12 md:py-16 lg:py-24 bg-jago-surface">
        <div className="container-jago text-center">
          <motion.div {...fadeInUp}>
            <SectionTitle title="Galeri Operasional" subtitle="Di Lapangan" accent={true} />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mt-12 mb-10">
            {[68, 69, 70, 71, 72, 73].map((num, i) => (
              <motion.div 
                key={i} 
                className="relative aspect-square rounded overflow-hidden border border-jago-border group"
                {...fadeInUp}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <SkeletonImage 
                  src={assetUrl(`/assets/foto/ADN022${num}.jpg`)}
                  alt={`Galeri Operasional Jago Towing ${i+1}`}
                  fill
                  className="object-cover transform-gpu transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-jago-black/20 group-hover:bg-transparent transition-colors duration-500 ease-out" />
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeInUp}>
            <Link 
              href="/galeri" 
              className="inline-flex items-center gap-2 border-2 border-primary-container text-primary-container px-8 py-3 rounded font-bold uppercase tracking-wide hover:bg-primary-container hover:text-on-primary transition-colors"
            >
              Lihat Semua Galeri
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 6. Testimoni */}
      <section id="testimoni" className="py-12 md:py-16 lg:py-24 bg-jago-black">
        <div className="container-jago">
          <motion.div {...fadeInUp}>
            <SectionTitle title="Testimoni Mereka" subtitle="Kata Pelanggan" accent={true} />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-12">
            {TESTIMONIALS.map((t, i) => (
              <motion.div 
                key={i} 
                className="bg-jago-surface border border-jago-border rounded-xl p-8 relative"
                {...fadeInUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <svg viewBox="0 0 24 24" className="absolute top-6 right-6 h-12 w-12 fill-primary-container/20" aria-hidden><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609L9.978 5.151C7.545 6.068 5.982 8.789 5.982 11h4v10H0z" /></svg>
                <div className="flex gap-1 text-primary-container mb-6">
                  {[1,2,3,4,5].map(star => <svg key={star} viewBox="0 0 24 24" className="h-4 w-4 fill-current"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>)}
                </div>
                <p className="text-body-lg text-on-surface mb-6 relative z-10 italic">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 bg-jago-card rounded-full flex items-center justify-center text-primary-container font-bold font-barlow text-xl">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-bold text-on-surface">{t.name}</h5>
                    <p className="text-body-sm text-on-surface-variant">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
