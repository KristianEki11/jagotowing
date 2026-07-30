import type { Metadata } from 'next';
import { Barlow_Condensed, DM_Sans } from 'next/font/google';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import { SITE } from '@/data/site';
import { assetUrl } from '@/lib/assets';
import './globals.css';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-barlow',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Jago Towing | Layanan Towing 24 Jam Antar Pulau',
    template: '%s | Jago Towing',
  },
  description:
    'Jasa towing mobil, motor besar, dan alat berat terpercaya di Indonesia. Melayani Jawa, Bali, Kalimantan, dan Sumatera.',
  icons: {
    icon: assetUrl('/logo-nobg.png'),
    shortcut: assetUrl('/logo-nobg.png'),
    apple: assetUrl('/logo-nobg.png'),
  },
  keywords: [
    'jasa towing',
    'towing mobil',
    'towing yogyakarta',
    'kirim motor',
    'ekspedisi alat berat',
    'towing antar pulau',
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: '/',
    siteName: SITE.name,
    title: 'Jago Towing | Layanan Towing 24 Jam',
    description: 'Towing profesional untuk mobil, motor besar, dan alat berat.',
    images: [{ url: assetUrl('/assets/foto/ADN02266.jpg') }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jago Towing | Layanan Towing 24 Jam',
    description: 'Towing profesional untuk mobil, motor besar, dan alat berat.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: SITE.name,
  description: 'Layanan towing kendaraan antar pulau Indonesia',
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.line,
    addressLocality: 'Kasihan, Bantul',
    addressRegion: 'Daerah Istimewa Yogyakarta',
    postalCode: '55184',
    addressCountry: 'ID',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '00:00',
    closes: '23:59',
  },
  areaServed: ['Jawa', 'Bali', 'Kalimantan', 'Sumatera'],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${barlowCondensed.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-jago-black font-body text-jago-text" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
