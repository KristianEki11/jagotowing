import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Jago Towing - Jasa Towing 24 Jam',
    short_name: 'Jago Towing',
    description: 'Layanan towing mobil, motor besar, dan alat berat antar pulau.',
    start_url: '/',
    display: 'standalone',
    background_color: '#111111',
    theme_color: '#D62828',
    icons: [{ src: '/favicon.ico', type: 'image/x-icon' }],
  };
}
