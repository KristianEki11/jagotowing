export type HomeFeature = {
  title: string;
  description: string;
  icon: string;
};

export const HOME_FEATURES: readonly HomeFeature[] = [
  {
    title: 'Terpercaya',
    icon: 'verified',
    description: 'Berpengalaman menangani berbagai jenis kendaraan dan kebutuhan pengiriman.',
  },
  {
    title: 'GPS Tracking',
    icon: 'gps',
    description: 'Pantau posisi kendaraan Anda secara real-time selama pengiriman.',
  },
  {
    title: 'Respons Cepat',
    icon: 'speed',
    description: 'Tim siaga 24 jam dengan respon cepat untuk kebutuhan darurat.',
  },
  {
    title: 'Pengamanan Ketat',
    icon: 'shield',
    description: 'Pemuatan dan pengikatan mengikuti prosedur keamanan ketat.',
  },
  {
    title: 'Armada Siap Jalan',
    icon: 'fleet',
    description: 'Unit terawat untuk melayani rute dalam kota hingga lintas pulau.',
  },
  {
    title: 'Harga Transparan',
    icon: 'price',
    description: 'Konsultasi kebutuhan dan estimasi biaya sebelum perjalanan dimulai.',
  },
] as const;

export const TESTIMONIALS = [
  {
    name: 'Budi Santoso',
    role: 'Pemilik Dealer',
    text: 'Pengiriman mobil antar provinsi terasa aman. Timnya ramah dan pembaruan perjalanan selalu jelas.',
  },
  {
    name: 'Rudi Heryanto',
    role: 'Komunitas Moge',
    text: 'Pengikatan motor sangat rapi dan profesional. Motor sampai tanpa ada lecet.',
  },
  {
    name: 'Anita Wijaya',
    role: 'Pelanggan Pribadi',
    text: 'Saat mobil mogok malam hari, responsnya cepat dan penjelasan biayanya jelas.',
  },
] as const;
