import { assetUrl } from '@/lib/assets';

export const GALLERY_CATEGORIES = [
  'Semua',
  'Towing Mobil',
  'Towing Hidrolis',
  'Towing Moge',
  'Alat Berat',
  'Armada',
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];
export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, 'Semua'>;
};

function getPhotoCategory(number: number): GalleryPhoto['category'] {
  if (number >= 61 && number <= 64) return 'Towing Mobil';
  if (number >= 70 && number <= 73) return 'Towing Hidrolis';
  if (number >= 80 && number <= 83) return 'Towing Moge';
  if (number >= 90 && number <= 93) return 'Alat Berat';
  return 'Armada';
}

const PHOTO_NUMBERS = Array.from({ length: 34 }, (_, index) => index + 61).filter(
  (number) => number !== 75,
);

export const GALLERY_PHOTOS: readonly GalleryPhoto[] = [
  ...PHOTO_NUMBERS.map((number) => {
    const filename = `ADN022${number}.jpg`;
    const category = getPhotoCategory(number);

    return {
      id: filename,
      src: assetUrl(`/assets/foto/${filename}`),
      alt: `Dokumentasi ${category.toLowerCase()} Jago Towing`,
      category,
    };
  }),
  {
    id: 'ADN02286-2.jpg',
    src: assetUrl('/assets/foto/ADN02286-2.jpg'),
    alt: 'Dokumentasi armada Jago Towing',
    category: 'Armada',
  },
  {
    id: '3731712371869.jpg',
    src: assetUrl('/assets/foto/3731712371869.jpg'),
    alt: 'Dokumentasi towing mobil Jago Towing',
    category: 'Towing Mobil',
  },
  {
    id: '4161609376943.jpg',
    src: assetUrl('/assets/foto/4161609376943.jpg'),
    alt: 'Dokumentasi unit armada Jago Towing',
    category: 'Armada',
  },
  {
    id: '4491609377091.jpg',
    src: assetUrl('/assets/foto/4491609377091.jpg'),
    alt: 'Dokumentasi towing hidrolis Jago Towing',
    category: 'Towing Hidrolis',
  },
  {
    id: '5111613531329.jpg',
    src: assetUrl('/assets/foto/5111613531329.jpg'),
    alt: 'Dokumentasi towing moge Jago Towing',
    category: 'Towing Moge',
  },
  {
    id: '7541712371848.jpg',
    src: assetUrl('/assets/foto/7541712371848.jpg'),
    alt: 'Dokumentasi pengangkutan alat berat Jago Towing',
    category: 'Alat Berat',
  },
];
