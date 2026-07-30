import SkeletonImage from './SkeletonImage';
import Link from 'next/link';

type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
  imageSrc: string;
  imageAlt?: string;
  index?: string;
};

export default function ServiceCard({
  title,
  description,
  href,
  imageSrc,
  imageAlt = title,
  index,
}: ServiceCardProps) {
  return (
    <Link href={href} className="group card-jago block overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden">
        <SkeletonImage
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover transform-gpu transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] grayscale group-hover:grayscale-0 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-jago-black/70 via-transparent to-transparent z-20 pointer-events-none" />
        {index && (
          <span className="absolute bottom-4 left-5 font-heading text-4xl font-bold tracking-tight text-white/90">
            {index}
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-heading text-2xl font-bold uppercase leading-none text-white transition-colors group-hover:text-primary-container">
          {title}
        </h3>
        <p className="mt-4 text-sm leading-6 text-jago-text-variant">{description}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-primary-container">
          Lihat Detail <span aria-hidden>-&gt;</span>
        </span>
      </div>
    </Link>
  );
}
