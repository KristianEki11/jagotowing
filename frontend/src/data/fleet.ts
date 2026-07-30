import { assetUrl } from '@/lib/assets';

export const FLEET_UNITS = [
  { id: 'nmr-01', title: 'Isuzu Elf NMR 01', image: assetUrl('/assets/foto/ADN02262.jpg') },
  { id: 'nmr-02', title: 'Isuzu Elf NMR 02', image: assetUrl('/assets/foto/ADN02263.jpg') },
  { id: 'nmr-03', title: 'Isuzu Elf NMR 03', image: assetUrl('/assets/foto/ADN02264.jpg') },
  { id: 'nmr-04', title: 'Isuzu Elf NMR 04', image: assetUrl('/assets/foto/ADN02265.jpg') },
  { id: 'nmr-05', title: 'Isuzu Elf NMR 05', image: assetUrl('/assets/foto/ADN02266.jpg') },
  { id: 'nmr-06', title: 'Isuzu Elf NMR 06', image: assetUrl('/assets/foto/ADN02267.jpg') },
] as const;

export const FLEET_FEATURES = [
  {
    title: 'Winch Hidrolik Tugas Berat',
    description: 'Heavy-duty hydraulic winch untuk menarik kendaraan dengan aman saat proses evakuasi.',
  },
  {
    title: 'GPS Tracking Real-time',
    description: 'Lacak posisi armada secara presisi dan dapatkan pembaruan perjalanan.',
  },
  {
    title: 'Sabuk Pengaman Kendaraan',
    description: 'Specialized tie-down yang menjamin kendaraan tetap stabil selama perjalanan.',
  },
  {
    title: 'APAR dan P3K',
    description: 'Perlengkapan keselamatan standar tersedia pada setiap unit operasional.',
  },
  {
    title: 'Lampu Strobo',
    description: 'Penerangan tambahan untuk proses towing pada malam hari atau kondisi darurat.',
  },
  {
    title: 'Perawatan Berkala',
    description: 'Unit diperiksa secara rutin agar tetap siap menjalankan penjemputan.',
  },
] as const;
