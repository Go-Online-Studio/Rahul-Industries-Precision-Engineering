'use client';

import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { PRIMARY_PHONE_DISPLAY } from '@/src/lib/site-config';
import { getGeneralQuoteUrl } from '@/src/lib/whatsapp';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-4 right-4 z-40 flex flex-col items-center gap-2.5 sm:bottom-5 sm:right-5"
    >
      {/* Back to Top (intentionally smaller than Call & WhatsApp) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border-hairline bg-white text-navy-900 shadow-md transition-all duration-200 hover:bg-surface-slate ${
          showTop
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-2 opacity-0'
        }`}
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>

      {/* Direct Phone Call FAB */}
      <a
        href={`tel:${PRIMARY_PHONE_DISPLAY.replace(/\s+/g, '')}`}
        aria-label={`Call Rahul Industries on ${PRIMARY_PHONE_DISPLAY}`}
        title={`Call ${PRIMARY_PHONE_DISPLAY}`}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-navy-800"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>

      {/* WhatsApp FAB */}
      <a
        href={getGeneralQuoteUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Rahul Industries on WhatsApp (${PRIMARY_PHONE_DISPLAY})`}
        title="WhatsApp enquiry"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-wa-green text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-wa-green-hover"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}
