'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, ArrowUpRight, MessageCircle } from 'lucide-react';
import BrandMark from './BrandMark';
import ScrollProgressBar from './ScrollProgressBar';
import { SERVICES } from '@/src/data/services';
import { getGeneralQuoteUrl } from '@/src/lib/whatsapp';
import { SITE_NAME } from '@/src/lib/site-config';

export default function Header() {
  const pathname = usePathname();
  const [dropdownPath, setDropdownPath] = useState<string | null>(null);
  const [mobilePath, setMobilePath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const dropdownOpen = dropdownPath === pathname;
  const mobileOpen = mobilePath === pathname;

  const setDropdownOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setDropdownPath((prev) => {
      const current = prev === pathname;
      const target = typeof next === 'function' ? next(current) : next;
      return target ? pathname : null;
    });
  };

  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setMobilePath((prev) => {
      const current = prev === pathname;
      const target = typeof next === 'function' ? next(current) : next;
      return target ? pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownPath(null);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownPath(null);
        setMobilePath(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const isServicesActive = pathname?.startsWith('/services');

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-sm transition-colors duration-200 ${
        scrolled ? 'border-border-hairline shadow-sm' : 'border-border-hairline/70'
      }`}
    >
      <ScrollProgressBar />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:h-[72px] lg:gap-8 lg:px-8">
        {/* Zone 1: Clean single-line brand lockup */}
        <Link
          href="/"
          className="inline-flex min-w-0 shrink items-center gap-2 text-navy-900 whitespace-nowrap focus-visible:rounded sm:shrink-0 sm:gap-2.5"
          aria-label={`${SITE_NAME} — Home`}
        >
          <BrandMark size={28} />
          <span className="truncate font-display text-[15px] font-bold tracking-tight text-navy-900 whitespace-nowrap sm:text-lg">
            Rahul Industries
          </span>
        </Link>

        {/* Zone 2: Concise single-line desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-sm font-medium text-ink-secondary lg:flex"
        >
          <Link
            href="/"
            className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
              pathname === '/'
                ? 'border-cta-red text-navy-900'
                : 'border-transparent hover:text-navy-900'
            }`}
          >
            Home
          </Link>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-controls="header-services-menu"
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors cursor-pointer ${
                isServicesActive
                  ? 'border-cta-red text-navy-900'
                  : 'border-transparent hover:text-navy-900'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div
                id="header-services-menu"
                role="menu"
                aria-label="Manufacturing services"
                className="absolute left-0 top-full w-80 pt-2"
              >
                <div className="rounded-lg border border-border-hairline bg-white p-2 shadow-xl">
                  <Link
                    href="/services/"
                    role="menuitem"
                    onClick={() => setDropdownOpen(false)}
                    className="mb-1 flex items-center justify-between rounded-md bg-surface-slate px-3 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-surface-mist"
                  >
                    <span>All Manufacturing Services</span>
                    <ArrowUpRight className="h-4 w-4 text-steel-600" aria-hidden="true" />
                  </Link>
                  <div className="my-1 border-t border-border-hairline" />
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}/`}
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                      className="block rounded-md px-3 py-2 transition-colors hover:bg-surface-slate"
                    >
                      <span className="block text-sm font-semibold text-navy-900">
                        {service.shortTitle}
                      </span>
                      <span className="block text-xs text-ink-muted tabular-nums">
                        {service.capacityHighlight}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#capabilities"
            className="whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 transition-colors hover:text-navy-900"
          >
            Capabilities
          </Link>
          <Link
            href="/#process"
            className="whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 transition-colors hover:text-navy-900"
          >
            Process
          </Link>
          <Link
            href="/#industries"
            className="whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 transition-colors hover:text-navy-900"
          >
            Industries
          </Link>
          <Link
            href="/#faq"
            className="whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 transition-colors hover:text-navy-900"
          >
            FAQ
          </Link>
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <a
            href={getGeneralQuoteUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Request a quote from Rahul Industries on WhatsApp"
            className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded bg-cta-red px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-cta-red-hover whitespace-nowrap shrink-0 sm:min-h-[40px] sm:gap-2 sm:px-5 sm:py-2 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 hidden sm:inline" aria-hidden="true" />
            <span className="sm:hidden">Quote</span>
            <span className="hidden sm:inline">Request a Quote</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-border-hairline text-navy-900 transition-colors hover:bg-surface-slate sm:h-11 sm:w-11 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer with theme-matched inner scroller */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="theme-scroll max-h-[calc(100svh-4rem)] overflow-y-auto overscroll-contain border-t border-border-hairline bg-white lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-7xl space-y-1 px-3 pb-24 pt-3 sm:px-6 sm:pb-8 sm:pt-4"
          >
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded px-3 text-base font-medium text-navy-900 hover:bg-surface-slate"
            >
              Home
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="flex min-h-[44px] w-full items-center justify-between rounded px-3 text-base font-medium text-navy-900 hover:bg-surface-slate"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileServicesOpen && (
                <div className="mt-1 space-y-1 border-t border-border-hairline pl-3 pt-1">
                  <Link
                    href="/services/"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded px-3 text-sm font-semibold text-steel-700 hover:bg-surface-slate"
                  >
                    All Manufacturing Services
                  </Link>
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}/`}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[44px] items-center justify-between rounded px-3 text-sm text-ink-secondary hover:bg-surface-slate"
                    >
                      <span>{service.title}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/#capabilities"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded px-3 text-base font-medium text-navy-900 hover:bg-surface-slate"
            >
              Capabilities
            </Link>
            <Link
              href="/#process"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded px-3 text-base font-medium text-navy-900 hover:bg-surface-slate"
            >
              Process
            </Link>
            <Link
              href="/#industries"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded px-3 text-base font-medium text-navy-900 hover:bg-surface-slate"
            >
              Industries
            </Link>
            <Link
              href="/#faq"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded px-3 text-base font-medium text-navy-900 hover:bg-surface-slate"
            >
              FAQ
            </Link>

            <div className="mt-3 border-t border-border-hairline pt-3">
              <a
                href={getGeneralQuoteUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded bg-cta-red px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cta-red-hover"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Request a Quote on WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
