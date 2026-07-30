import Link from 'next/link';

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: readonly BreadcrumbItem[];
  className?: string;
  inverse?: boolean;
};

export default function Breadcrumb({ items, className = '', inverse = false }: BreadcrumbProps) {
  const linkClass = inverse
    ? 'text-white/65 hover:text-white'
    : 'text-jago-text-secondary hover:text-primary-container';
  const currentClass = inverse ? 'text-white' : 'text-jago-text';

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium uppercase tracking-[0.14em]">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {isCurrent || !item.href ? (
                <span aria-current={isCurrent ? 'page' : undefined} className={currentClass}>
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className={`transition-colors ${linkClass}`}>
                  {item.label}
                </Link>
              )}
              {!isCurrent && <span aria-hidden className={inverse ? 'text-white/35' : 'text-jago-text-secondary'}>/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
