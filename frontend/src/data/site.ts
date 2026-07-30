export const SITE = {
  name: 'Jago Towing',
  url: 'https://jagotowing.com',
  phone: '+6281227441441',
  phoneDisplay: '0812-2744-1441',
  whatsAppNumber: '6281227441441',
  email: 'info@jagotowing.com',
  address: {
    business: 'Jago Towing (Koh Petrus)',
    line: 'Jl. Bugisan Selatan, Senggotan, Tirtonirmolo',
    locality: 'Kasihan, Bantul, DI Yogyakarta 55184',
  },
} as const;

export const NAV_ITEMS = [
  { label: 'Beranda', href: '/' },
  { label: 'Layanan', href: '/layanan' },
  { label: 'Armada', href: '/armada' },
  { label: 'Galeri', href: '/galeri' },
  { label: 'Hubungi Kami', href: '/hubungi-kami' },
] as const;

const DEFAULT_WHATSAPP_MESSAGE =
  'Halo Jago Towing, saya ingin bertanya tentang layanan towing.';

export function getWhatsAppUrl(message = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${SITE.whatsAppNumber}?text=${encodeURIComponent(message)}`;
}
