import { MessageCircle, Mail, Phone, MapPin } from 'lucide-react';
import {
  BUSINESS_ADDRESS,
  GOOGLE_MAPS_URL,
  PRIMARY_PHONE_DISPLAY,
  PUBLIC_EMAIL,
} from '@/src/lib/site-config';
import { getGeneralQuoteUrl, getServiceQuoteUrl } from '@/src/lib/whatsapp';
import GsapHeading from './GsapHeading';
import GsapParallax from './GsapParallax';

interface PreFooterCtaProps {
  serviceName?: string;
  headline?: string;
  subline?: string;
}

export default function PreFooterCta({
  serviceName,
  headline = 'Have a part in mind?',
  subline = 'Share your drawing, material grade, and quantity. Our engineering team responds directly on WhatsApp or email.',
}: PreFooterCtaProps) {
  const quoteUrl = serviceName ? getServiceQuoteUrl(serviceName) : getGeneralQuoteUrl();

  return (
    <section
      aria-label="Request a manufacturing quotation"
      className="bg-navy-band relative overflow-hidden bg-navy-900 text-white"
    >
      {/* Subtle concentric arc geometric signature with scroll-scrubbed parallax */}
      <GsapParallax
        yShift={60}
        className="pointer-events-none absolute -right-28 top-1/2 h-[420px] w-[420px] -translate-y-1/2"
      >
        <div
          aria-hidden="true"
          className="h-full w-full rounded-full border-[38px] border-white/[0.045]"
        />
      </GsapParallax>
      <GsapParallax
        yShift={-40}
        className="pointer-events-none absolute -right-6 top-1/2 h-[260px] w-[260px] -translate-y-1/2"
      >
        <div
          aria-hidden="true"
          className="h-full w-full rounded-full border-[26px] border-white/[0.045]"
        />
      </GsapParallax>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-steel-300">
              <span className="h-[2px] w-5 bg-cta-red" aria-hidden="true" />
              <span>Start a project</span>
            </div>
            <GsapHeading
              as="h2"
              text={headline}
              accentText="Let’s bring it to life."
              accentClassName="text-steel-300"
              breakBeforeAccent
              className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
            />
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              {subline}
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                serviceName
                  ? `Discuss ${serviceName} on WhatsApp`
                  : 'Start your manufacturing project on WhatsApp'
              }
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded bg-cta-red px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-cta-red-hover whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{serviceName ? 'Discuss on WhatsApp' : 'Start Your Project'}</span>
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 text-sm text-slate-300 sm:grid-cols-3">
          <a
            href={`tel:${PRIMARY_PHONE_DISPLAY.replace(/\s+/g, '')}`}
            className="flex items-center gap-2.5 transition-colors hover:text-white"
          >
            <Phone className="h-4 w-4 shrink-0 text-steel-300" aria-hidden="true" />
            <span className="tabular-nums">{PRIMARY_PHONE_DISPLAY}</span>
          </a>
          <a
            href={`mailto:${PUBLIC_EMAIL}`}
            className="flex items-center gap-2.5 break-all transition-colors hover:text-white"
          >
            <Mail className="h-4 w-4 shrink-0 text-steel-300" aria-hidden="true" />
            <span>{PUBLIC_EMAIL}</span>
          </a>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-2.5 transition-colors hover:text-white"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-steel-300" aria-hidden="true" />
            <span className="leading-snug">{BUSINESS_ADDRESS}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
