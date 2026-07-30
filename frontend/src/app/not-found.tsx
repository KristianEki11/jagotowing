import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-display-lg font-heading text-primary-container mb-4">
        404
      </h1>
      <h2 className="text-headline-lg font-heading uppercase mb-2">
        Halaman Tidak Ditemukan
      </h2>
      <p className="text-body-lg text-jago-text-secondary mb-8">
        Maaf, halaman yang Anda cari tidak tersedia.
      </p>
      <Link href="/" className="btn-primary">
        Kembali ke Beranda
      </Link>
    </div>
  );
}
