'use client';

import { useEffect, useRef, useState } from 'react';

const STATS = [
  { value: '24/7', label: 'Layanan Siaga', isNumeric: false },
  { value: '500', suffix: '+', label: 'Pengiriman Ditangani', isNumeric: true },
  { value: '4', label: 'Pulau Besar', isNumeric: true },
  { value: '100', suffix: '%', label: 'Fokus Keamanan', isNumeric: true },
] as const;

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return inView;
}

function AnimatedNumber({ target, suffix = '', active }: { target: number; suffix?: string; active: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let frame: number;
    const duration = 1500;
    const start = performance.now();

    function step(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(step);
    }

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  return <>{active ? count : 0}{suffix}</>;
}

export default function StatsBar({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);

  return (
    <section
      ref={ref}
      className={`border-y border-jago-border bg-jago-card ${className}`}
      aria-label="Ringkasan layanan"
    >
      <div className="container-jago grid grid-cols-2 divide-x divide-y divide-jago-border sm:grid-cols-4 sm:divide-y-0">
        {STATS.map((stat) => (
          <div key={stat.label} className="px-4 py-5 text-center sm:px-6 sm:py-6">
            <p className="font-heading text-2xl font-bold leading-none text-white sm:text-3xl">
              {stat.isNumeric ? (
                <AnimatedNumber target={Number(stat.value)} suffix={'suffix' in stat ? stat.suffix : ''} active={inView} />
              ) : (
                stat.value
              )}
            </p>
            <p className="mt-2 text-[0.65rem] font-medium uppercase tracking-[0.14em] text-jago-text-variant sm:text-xs">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
