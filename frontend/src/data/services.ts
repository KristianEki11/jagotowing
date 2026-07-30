import { assetUrl } from '@/lib/assets';

export type ServiceSlug =
  | 'towing-mobil'
  | 'towing-hidrolis'
  | 'towing-moge'
  | 'alat-berat';

export type ServiceContentSection = {
  title?: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  ordered?: boolean;
};

export type ServiceDetail = {
  slug: ServiceSlug;
  title: string;
  cardTitle: string;
  description: string;
  metadataDescription: string;
  eyebrow: string;
  image: string;
  imageAlt: string;
  contentTitle: string;
  contentSubtitle?: string;
  content: readonly ServiceContentSection[];
  sidebarTitle: string;
  sidebarItems: readonly string[];
  featureCards?: readonly { title: string; description: string }[];
  processSteps?: readonly { number: string; title: string; description: string }[];
  faqs?: readonly { question: string; answer: string }[];
  relatedSlugs: readonly ServiceSlug[];
};

export const SERVICES: readonly ServiceDetail[] = [
  {
    slug: 'towing-mobil',
    title: 'Towing Mobil',
    cardTitle: 'Towing Mobil',
    description:
      'Layanan derek gendong untuk mobil mogok, kecelakaan, atau pengiriman mobil antar kota dengan aman.',
    metadataDescription:
      'Layanan towing mobil profesional dan aman mencakup area Jawa, Bali, Sumatera, dan Kalimantan.',
    eyebrow: 'Layanan Utama',
    image: assetUrl('/assets/foto/ADN02271.jpg'),
    imageAlt: 'Armada Jago Towing mengangkut mobil',
    contentTitle: 'Tentang Layanan',
    content: [
      {
        paragraphs: [
          'Layanan towing mobil atau derek gendong kami memindahkan seluruh kendaraan ke atas truk. Pendekatan ini membantu menghindari risiko pada transmisi, suspensi, dan bumper yang dapat terjadi pada derek tarik konvensional.',
          'Kami melayani evakuasi mobil mogok, kendaraan pasca kecelakaan, pengiriman mobil baru, mobil klasik, hingga kebutuhan motorsport untuk rute dalam kota maupun lintas pulau.',
        ],
      },
    ],
    sidebarTitle: 'Area Cakupan',
    sidebarItems: ['Pulau Jawa', 'Pulau Bali', 'Pulau Sumatera', 'Pulau Kalimantan'],
    processSteps: [
      {
        number: '01',
        title: 'Hubungi Kami',
        description: 'Sampaikan lokasi penjemputan, tujuan, dan jenis kendaraan kepada tim siaga kami.',
      },
      {
        number: '02',
        title: 'Penjemputan',
        description: 'Armada berangkat dengan peralatan lengkap dan kru yang berpengalaman.',
      },
      {
        number: '03',
        title: 'Pengiriman Aman',
        description: 'Kendaraan dinaikkan dan diikat memakai strap khusus sesuai prosedur.',
      },
      {
        number: '04',
        title: 'Sampai Tujuan',
        description: 'Kendaraan diturunkan di tujuan dengan pemeriksaan akhir bersama pelanggan.',
      },
    ],
    faqs: [
      {
        question: 'Apakah layanan towing mobil tersedia 24 jam?',
        answer: 'Ya. Tim Jago Towing siap menerima kebutuhan evakuasi dan pengiriman mobil setiap hari.',
      },
      {
        question: 'Berapa lama waktu tunggu penjemputan?',
        answer: 'Waktu tiba bergantung pada lokasi dan kondisi lalu lintas. Tim kami akan memberikan estimasi setelah lokasi diterima.',
      },
      {
        question: 'Apakah kendaraan dapat diasuransikan selama pengiriman?',
        answer: 'Kami menjalankan prosedur keamanan ketat dan dapat membahas opsi perlindungan tambahan sesuai kebutuhan pengiriman.',
      },
    ],
    relatedSlugs: ['towing-hidrolis', 'towing-moge'],
  },
  {
    slug: 'towing-hidrolis',
    title: 'Towing Hidrolis',
    cardTitle: 'Towing Hidrolis',
    description:
      'Towing berteknologi hidrolis untuk mobil ceper, sport, dan kendaraan premium dengan ground clearance rendah.',
    metadataDescription:
      'Layanan towing hidrolis untuk mobil ceper, sport, dan kendaraan dengan ground clearance rendah.',
    eyebrow: 'Zero Angle Loading',
    image: assetUrl('/assets/foto/ADN02280.jpg'),
    imageAlt: 'Armada towing hidrolis Jago Towing',
    contentTitle: 'Teknologi Zero Angle Loading',
    contentSubtitle: 'Solusi aman untuk kendaraan dengan ground clearance rendah',
    content: [
      {
        paragraphs: [
          'Towing hidrolis menggunakan bak rata yang dapat diturunkan mendekati permukaan jalan. Sudut pemuatan yang sangat rendah membantu mengurangi risiko bumper atau bagian bawah kendaraan menyentuh ramp.',
        'Setiap pemuatan dilakukan perlahan dengan pengecekan posisi dan penguncian roda sebelum perjalanan dimulai.',
        ],
      },
      {
        title: 'Kendaraan yang Cocok',
        items: [
          'Supercar dan sports car',
          'Mobil modifikasi ceper atau stance',
          'Kendaraan klasik dan koleksi',
          'Mobil balap untuk event atau sirkuit',
        ],
      },
      {
        title: 'Proses Pengiriman',
        ordered: true,
        items: [
          'Posisi armada disesuaikan dengan kondisi kendaraan dan lokasi.',
          'Bak diturunkan untuk menghasilkan jalur muat yang landai.',
          'Kendaraan dimuat perlahan dengan panduan kru.',
          'Ban dikunci menggunakan wheel tie-down dan diperiksa kembali.',
          'Kendaraan dikirim dengan pembaruan perjalanan sesuai kebutuhan.',
        ],
      },
    ],
    sidebarTitle: 'Penanganan Khusus',
    sidebarItems: [
      'Bak rata dengan sistem hidrolis',
      'Wheel tie-down untuk tiap kendaraan',
      'Kru berpengalaman untuk kendaraan premium',
      'Konsultasi rute sebelum pengiriman',
    ],
    relatedSlugs: ['towing-mobil', 'towing-moge'],
  },
  {
    slug: 'towing-moge',
    title: 'Towing Moge',
    cardTitle: 'Towing Motor Besar',
    description:
      'Pengiriman dan evakuasi motor gede dengan wheel chock dan pengikat khusus agar aman sampai tujuan.',
    metadataDescription:
      'Layanan pengiriman motor gede, Harley Davidson, dan sportbike dengan sistem tie-down khusus dan wheel chocks.',
    eyebrow: 'Motor Besar dan Koleksi',
    image: assetUrl('/assets/foto/ADN02290.jpg'),
    imageAlt: 'Pengiriman motor besar oleh Jago Towing',
    contentTitle: 'Pengiriman Moge Aman dan Profesional',
    contentSubtitle: 'Harley Davidson, sportbike, hingga motor custom',
    content: [
      {
        paragraphs: [
          'Motor besar adalah kendaraan bernilai tinggi yang membutuhkan penanganan khusus. Kami menyesuaikan metode pengikatan dan posisi muat dengan tipe serta dimensi motor Anda.',
          'Layanan ini cocok untuk kebutuhan touring, event komunitas, perpindahan domisili, atau transaksi jual beli antar kota dan antar pulau.',
        ],
      },
      {
        title: 'Keunggulan Peralatan',
        items: [
          'Wheel chock untuk menjaga roda depan tetap stabil.',
          'Soft loop tie-down yang mengurangi risiko gores pada bodi dan fairing.',
          'Alas antiselip dan peredam getaran untuk perjalanan jauh.',
        ],
      },
      {
        title: 'Jenis Moge yang Ditangani',
        items: [
          'Cruiser seperti Harley Davidson dan Indian',
          'Sportbike seperti Ducati, Yamaha R-series, dan Kawasaki Ninja',
          'Adventure dan touring seperti BMW GS atau Honda Africa Twin',
          'Motor custom, klasik, dan koleksi',
        ],
      },
    ],
    sidebarTitle: 'Standar Pengamanan',
    sidebarItems: [
      'Pemeriksaan kondisi motor sebelum muat',
      'Wheel chock dan strap khusus',
      'Proteksi titik kontak bodi',
      'Pembaruan status perjalanan',
    ],
    processSteps: [
      {
        number: '01',
        title: 'Konfirmasi Detail',
        description: 'Informasikan jenis motor, lokasi penjemputan, dan tujuan pengiriman.',
      },
      {
        number: '02',
        title: 'Persiapan Unit',
        description: 'Kru menyiapkan wheel chock, soft loop tie-down, dan alas antiselip.',
      },
      {
        number: '03',
        title: 'Pemuatan Aman',
        description: 'Motor dimuat dengan hati-hati, roda dikunci, dan titik kontak dilindungi.',
      },
      {
        number: '04',
        title: 'Pengiriman & Serah Terima',
        description: 'Motor dikirim dengan pembaruan status perjalanan dan diturunkan di tujuan.',
      },
    ],
    relatedSlugs: ['towing-hidrolis', 'towing-mobil'],
  },
  {
    slug: 'alat-berat',
    title: 'Ekspedisi Alat Berat',
    cardTitle: 'Alat Berat dan Ekspedisi',
    description:
      'Transportasi alat berat, forklift, excavator, dan mass fleet untuk kebutuhan proyek antar kota dan lintas pulau.',
    metadataDescription:
      'Layanan ekspedisi alat berat, forklift, excavator, dan transportasi mass fleet antar kota dan lintas pulau.',
    eyebrow: 'B2B dan Proyek Skala Besar',
    image: assetUrl('/assets/foto/ADN02262.jpg'),
    imageAlt: 'Armada Jago Towing untuk ekspedisi alat berat',
    contentTitle: 'Logistik yang Terencana dan Terkendali',
    contentSubtitle: 'Transportasi alat berat untuk proyek, industri, dan kebutuhan B2B',
    content: [
      {
        paragraphs: [
          'Pemindahan alat berat membutuhkan perencanaan rute, armada yang tepat, dan prosedur keselamatan yang disiplin. Jago Towing membantu kebutuhan transportasi untuk konstruksi, pertambangan, perindustrian, dan proyek B2B lainnya.',
          'Tim kami dapat membantu menyiapkan estimasi pengiriman, kebutuhan pengawalan, dan rencana rute untuk perjalanan antar kota maupun lintas pulau.',
        ],
      },
    ],
    featureCards: [
      {
        title: 'Forklift dan Reach Truck',
        description: 'Pengiriman dari dan ke pabrik, gudang, atau kawasan industri.',
      },
      {
        title: 'Excavator dan Dozer',
        description: 'Transportasi unit untuk area konstruksi, tambang, dan proyek infrastruktur.',
      },
      {
        title: 'Genset dan Trafo',
        description: 'Pemindahan perangkat energi bervolume besar dengan penanganan khusus.',
      },
      {
        title: 'Mass Fleet',
        description: 'Distribusi beberapa unit kendaraan dalam satu rencana pengiriman proyek.',
      },
    ],
    sidebarTitle: 'Konsultasi Proyek',
    sidebarItems: [
      'Analisis jenis unit dan kebutuhan armada',
      'Perencanaan rute dan jadwal pengiriman',
      'Diskusi kebutuhan izin atau pengawalan',
      'Estimasi biaya yang transparan',
    ],
    processSteps: [
      {
        number: '01',
        title: 'Konsultasi Kebutuhan',
        description: 'Sampaikan jenis unit, rute pengiriman, dan timeline proyek kepada tim logistik kami.',
      },
      {
        number: '02',
        title: 'Survei & Perencanaan',
        description: 'Tim kami menganalisis kebutuhan armada, rute, dan izin yang diperlukan.',
      },
      {
        number: '03',
        title: 'Eksekusi Pengiriman',
        description: 'Unit dimuat dengan prosedur keselamatan ketat dan dikirim sesuai jadwal.',
      },
      {
        number: '04',
        title: 'Serah Terima',
        description: 'Unit diturunkan di lokasi tujuan dengan pemeriksaan kondisi bersama klien.',
      },
    ],
    faqs: [
      {
        question: 'Apakah bisa mengirim alat berat antar pulau?',
        answer: 'Ya, kami melayani pengiriman alat berat lintas pulau termasuk Jawa, Sumatera, Kalimantan, dan Bali dengan perencanaan rute yang matang.',
      },
      {
        question: 'Berapa unit yang bisa dikirim sekaligus?',
        answer: 'Tergantung jenis dan dimensi unit. Tim kami akan membantu merencanakan pengiriman batch sesuai kebutuhan proyek Anda.',
      },
      {
        question: 'Apakah tersedia layanan pengawalan?',
        answer: 'Untuk unit over-dimension, kami dapat mengkoordinasikan pengawalan kepolisian dan izin jalan khusus sesuai regulasi.',
      },
    ],
    relatedSlugs: ['towing-mobil', 'towing-hidrolis'],
  },
];

export function getService(slug: string) {
  return SERVICES.find((service) => service.slug === slug);
}
