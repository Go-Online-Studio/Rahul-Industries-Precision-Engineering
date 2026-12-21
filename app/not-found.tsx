import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { buildPageMetadata } from '@/src/lib/seo';
import { getGeneralQuoteUrl } from '@/src/lib/whatsapp';
import { SERVICES } from '@/src/data/services';

export const metadata: Metadata = buildPageMetadata({
  title: 'Page Not Found | Rahul Industries',
  description:
    'The page you are looking for could not be found. Explore Rahul Industries manufacturing services in Makarpura GIDC, Vadodara.',
  path: '/404/',
  noIndex: true,
});

export default function NotFoundPage() {
  return (
    <section className="bg-surface-slate py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="font-display text-sm font-bold tracking-wider text-cta-red tabular-nums">
          404
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-5xl">
          This page could not be found.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
          The link may have moved or belongs to a future phase of this sample site. You can
          return home, browse all manufacturing services, or reach us directly on WhatsApp.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <a
            href={getGeneralQuoteUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded bg-cta-red px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cta-red-hover"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </a>
        </div>

        <div className="mt-12 border-t border-border-hairline pt-8 text-left">
          <h2 className="text-center text-xs font-semibold tracking-wider text-steel-600">
            AVAILABLE MANUFACTURING PAGES
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}/`}
                className="rounded border border-border-hairline bg-white px-4 py-3 text-sm font-semibold text-navy-900 transition-colors hover:border-steel-600"
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
