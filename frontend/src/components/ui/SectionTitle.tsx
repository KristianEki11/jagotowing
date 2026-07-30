type SectionTitleProps = {
  title: string;
  subtitle?: string;
  accent?: boolean;
  align?: 'start' | 'center';
  className?: string;
};

export default function SectionTitle({
  title,
  subtitle,
  accent = true,
  align = 'start',
  className = '',
}: SectionTitleProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={`flex gap-3 ${isCentered ? 'items-end justify-center text-center' : 'items-end'} ${className}`}
    >
      {accent && <span aria-hidden className="accent-bar mb-1" />}
      <div className={isCentered ? 'flex flex-col items-center' : 'flex flex-col'}>
        {subtitle && <p className="eyebrow mb-2">{subtitle}</p>}
        <h2 className="font-heading text-2xl font-bold uppercase leading-none tracking-wide text-jago-text sm:text-3xl md:text-4xl">
          {title}
        </h2>
      </div>
    </div>
  );
}
