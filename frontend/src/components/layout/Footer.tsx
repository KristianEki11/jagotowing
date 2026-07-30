import Link from 'next/link';
import Image from 'next/image';
import { assetUrl } from '@/lib/assets';
import { NAV_ITEMS, SITE } from '@/data/site';

export default function Footer() {
  return (
    <footer className="border-t border-primary-container bg-jago-surface text-white">
      <div className="container-jago grid gap-10 py-12 sm:gap-12 sm:py-14 md:grid-cols-[minmax(0,1.5fr)_minmax(12rem,0.7fr)] md:py-16">
        <section>
          <Link href="/" className="inline-block">
            <Image
              src={assetUrl('/logo-nobg.png')}
              alt="Logo Jago Towing"
              width={140}
              height={70}
              className="h-11 w-auto object-contain sm:h-14"
            />
          </Link>
          <p className="mt-4 max-w-xl text-sm leading-7 text-jago-text-variant sm:mt-5 sm:text-base">
            Layanan towing dan pengiriman kendaraan dengan koordinasi yang jelas, armada terawat, dan kesiapan operasional 24 jam.
          </p>
          <address className="mt-6 space-y-1.5 not-italic text-xs leading-6 text-jago-text-variant sm:mt-7 sm:space-y-2 sm:text-sm">
            <p>{SITE.address.business}</p>
            <p>{SITE.address.line}</p>
            <p>{SITE.address.locality}</p>
            <p className="pt-1">
              <a href={`tel:${SITE.phone}`} className="transition-colors hover:text-white">
                {SITE.phoneDisplay} (24 Jam)
              </a>
            </p>
            <p>
              <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-white">
                {SITE.email}
              </a>
            </p>
          </address>
        </section>

        <section>
          <h2 className="font-heading text-lg font-bold uppercase tracking-wide sm:text-xl">Tautan Cepat</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-jago-text-variant sm:mt-5 sm:space-y-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-primary-container">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <div className="border-t border-white/10 bg-jago-red-dark">
        <div className="container-jago py-3 text-center text-[0.65rem] text-white/75 sm:py-4 sm:text-xs sm:text-left">
          Copyright {new Date().getFullYear()} Jago Towing. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
