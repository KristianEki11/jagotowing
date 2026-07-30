'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { assetUrl } from '@/lib/assets';
import { getWhatsAppUrl, NAV_ITEMS } from '@/data/site';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Scroll listener for navbar background
  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  function isActive(href: string) {
    return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-primary-container/60 bg-jago-black/95 backdrop-blur-xl shadow-lg shadow-black/20'
          : 'border-b border-primary-container/30 bg-jago-black/70 backdrop-blur-md'
      }`}
    >
      <div className="container-jago flex h-16 items-center justify-between gap-5 sm:h-20">
        <Link
          href="/"
          className="flex items-center gap-3 font-heading text-xl font-bold uppercase tracking-wide text-white sm:text-2xl"
          onClick={() => setIsOpen(false)}
        >
          <Image
            src={assetUrl('/logo-nobg.png')}
            alt="Logo Jago Towing"
            width={120}
            height={60}
            className="h-9 w-auto object-contain sm:h-11"
            priority
          />
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`rounded px-3 py-2 text-sm font-medium uppercase tracking-[0.08em] transition-colors ${
                isActive(item.href)
                  ? 'text-primary-container'
                  : 'text-jago-text-variant hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noreferrer"
          className="btn-primary hidden shrink-0 lg:inline-flex"
        >
          WhatsApp
        </a>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded border border-jago-border text-white transition-colors hover:border-primary-container hover:text-primary-container lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          <span className="sr-only">{isOpen ? 'Tutup menu' : 'Buka menu'}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden>
            {isOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <nav
        id="mobile-navigation"
        aria-label="Navigasi seluler"
        className={`border-t border-jago-border bg-jago-black/98 backdrop-blur-xl transition-all duration-300 ease-in-out lg:hidden ${
          isOpen
            ? 'max-h-[100vh] opacity-100 visible'
            : 'max-h-0 opacity-0 invisible overflow-hidden'
        }`}
      >
        <div className="container-jago flex flex-col gap-1 py-4">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`rounded px-4 py-3 text-sm font-medium uppercase tracking-[0.08em] transition-colors ${
                isActive(item.href)
                  ? 'bg-primary-container/10 text-primary-container'
                  : 'text-jago-text-variant hover:bg-jago-card hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            onClick={() => setIsOpen(false)}
            className="btn-primary mt-3 text-center"
          >
            Hubungi via WhatsApp
          </a>
        </div>
      </nav>
    </header>
  );
}
