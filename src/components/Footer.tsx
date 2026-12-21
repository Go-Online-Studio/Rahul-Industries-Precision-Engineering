import Link from 'next/link';
import BrandMark from './BrandMark';
import { SERVICES } from '@/src/data/services';
import {
  BUSINESS_ADDRESS,
  GOOGLE_MAPS_URL,
  PRIMARY_PHONE_DISPLAY,
  PUBLIC_EMAIL,
  SHORT_LOCATION,
  SITE_NAME,
  SITE_TAGLINE,
} from '@/src/lib/site-config';
import { getGeneralQuoteUrl } from '@/src/lib/whatsapp';

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 text-center md:grid-cols-2 md:text-left lg:grid-cols-12">
          {/* Brand Column */}
          <div className="flex flex-col items-center md:items-start lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 text-white focus-visible:rounded"
            >
              <BrandMark variant="dark" size={36} />
              <span className="text-left">
                <span className="block font-display text-base font-bold tracking-tight text-white">
                  {SITE_NAME}
                </span>
                <span className="block text-xs text-slate-400">{SITE_TAGLINE}</span>
              </span>
            </Link>
            <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-slate-300 md:mx-0">
              Precision job work, custom tooling, and plastic injection moulding from our
              integrated works in Vadodara.
            </p>
            <p className="mt-4 text-xs font-semibold tracking-wider text-steel-300">
              {SHORT_LOCATION.toUpperCase()}
            </p>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-wider text-white">EXPLORE</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services/" className="transition-colors hover:text-white">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/#who-we-are" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#capabilities" className="transition-colors hover:text-white">
                  Capabilities
                </Link>
              </li>
              <li>
                <Link href="/#industries" className="transition-colors hover:text-white">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="transition-colors hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Expertise Links (every dedicated service page -> zero orphan pages) */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-white">EXPERTISE</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}/`}
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-white">
              START A CONVERSATION
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`tel:${PRIMARY_PHONE_DISPLAY.replace(/\s+/g, '')}`}
                  className="font-medium text-white tabular-nums transition-colors hover:text-steel-300"
                >
                  {PRIMARY_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={getGeneralQuoteUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp Enquiry (Rohan J. Patel)
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PUBLIC_EMAIL}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {PUBLIC_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed text-slate-300 transition-colors hover:text-white"
                >
                  {BUSINESS_ADDRESS}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <p>Makarpura GIDC, Vadodara, Gujarat, India · Sample Client Preview</p>
        </div>
      </div>
    </footer>
  );
}
