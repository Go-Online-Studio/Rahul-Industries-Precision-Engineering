import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, ChevronRight, MessageCircle } from 'lucide-react';
import { SERVICES } from '@/src/data/services';
import {
  buildBreadcrumbGraphNode,
  buildOrganizationGraphNode,
  buildPageMetadata,
} from '@/src/lib/seo';
import { canonicalUrl } from '@/src/lib/site-config';
import { getServiceQuoteUrl } from '@/src/lib/whatsapp';
import JsonLd from '@/src/components/JsonLd';
import SafePicture from '@/src/components/SafePicture';
import PreFooterCta from '@/src/components/PreFooterCta';
import { ServiceIcon } from '@/src/components/ServiceIcon';
import GsapHeading from '@/src/components/GsapHeading';
import GsapStaggerGrid from '@/src/components/GsapStaggerGrid';

export const metadata: Metadata = buildPageMetadata({
  title: 'Manufacturing Services in Vadodara | Rahul Industries',
  description:
    'Explore 6 manufacturing divisions at Rahul Industries Vadodara: VMC & CNC, wire-cut EDM, moulds & dies, plastic moulding, toolroom, and VMM inspection.',
  path: '/services/',
});

export default function ServicesHubPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationGraphNode(),
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl('/services/')}#collection`,
        url: canonicalUrl('/services/'),
        name: 'Manufacturing Services — Rahul Industries',
        description:
          'Complete overview of VMC & CNC machining, wire-cut EDM, moulds, dies, jigs, fixtures, plastic injection moulding, toolroom finishing, and dimensional inspection in Vadodara.',
        isPartOf: { '@type': 'WebSite', url: canonicalUrl('/') },
      },
      {
        '@type': 'ItemList',
        name: 'Rahul Industries Manufacturing Services',
        itemListElement: SERVICES.map((service, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: service.title,
          url: canonicalUrl(`/services/${service.slug}/`),
        })),
      },
      buildBreadcrumbGraphNode([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Header Band */}
      <section className="border-b border-border-hairline bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-ink-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="transition-colors hover:text-navy-900">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-navy-900">
                Services
              </li>
            </ol>
          </nav>

          <div className="mt-8 max-w-3xl">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-steel-600">
              <span className="h-[2px] w-5 bg-cta-red" aria-hidden="true" />
              <span>Services &amp; manufacturing hub</span>
            </div>
            <GsapHeading
              as="h1"
              immediate
              text="One Partner."
              accentText="Every Precision Manufacturing Service."
              className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-navy-900 sm:text-5xl"
            />
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              Rahul Industries combines VMC &amp; CNC machining, wire-cut EDM, EDM sparking,
              custom mould and die making, plastic injection moulding, conventional toolroom
              support, and VMM-CMM inspection at our Makarpura GIDC facility in Vadodara.
            </p>
          </div>

          {/* Horizontal Jump-Anchor Bar */}
          <nav
            aria-label="Jump to manufacturing service"
            className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border-hairline bg-border-hairline sm:grid-cols-2 lg:grid-cols-3"
          >
            {SERVICES.map((service) => (
              <a
                key={service.slug}
                href={`#${service.slug}`}
                className="flex items-center justify-between gap-3 bg-white px-5 py-4 text-sm font-semibold text-navy-900 transition-colors hover:bg-surface-slate"
              >
                <span className="truncate">{service.title}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-steel-600" aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Photographic Overview Card Grid */}
      <section className="bg-surface-slate py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">Manufacturing service directory</h2>
          <GsapStaggerGrid className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={`card-${service.slug}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-border-hairline bg-white transition-shadow duration-200 hover:shadow-md"
              >
                <Link
                  href={`/services/${service.slug}/`}
                  className="block aspect-[16/10] w-full overflow-hidden border-b border-border-hairline bg-white"
                  aria-label={`View ${service.title}`}
                >
                  <SafePicture
                    smSrc={service.heroImage.sm}
                    lgSrc={service.heroImage.lg}
                    alt={service.heroImage.alt}
                    width={600}
                    height={375}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    fallbackLabel={service.title}
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-surface-slate text-steel-600">
                      <ServiceIcon name={service.iconName} className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-semibold text-ink-muted tabular-nums">
                      {service.index}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-navy-900">
                    <Link
                      href={`/services/${service.slug}/`}
                      className="transition-colors hover:text-steel-600"
                    >
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-steel-600 tabular-nums">
                    {service.capacityHighlight}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {service.tagline}
                  </p>
                  <div className="mt-auto pt-4">
                    <Link
                      href={`/services/${service.slug}/`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-cta-red"
                    >
                      <span>View Full Service Page</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </GsapStaggerGrid>
        </div>
      </section>

      {/* Alternating Detailed Capability Summaries */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-steel-600">
                <span className="h-[2px] w-5 bg-cta-red" aria-hidden="true" />
                <span>Capabilities in detail</span>
              </div>
              <GsapHeading
                as="h2"
                text="From concept"
                accentText="to component."
                className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
              />
            </div>
            <p className="max-w-xs text-sm text-ink-muted">
              Select any division below for full process steps, machinery, and sample components.
            </p>
          </div>

          <div className="divide-y divide-border-hairline">
            {SERVICES.map((service, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={service.slug}
                  id={service.slug}
                  className="scroll-mt-24 py-14 first:pt-0 last:pb-0"
                >
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    <div
                      className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                    >
                      <div className="overflow-hidden rounded-lg border border-border-hairline bg-surface-slate">
                        <SafePicture
                          smSrc={service.heroImage.sm}
                          lgSrc={service.heroImage.lg}
                          alt={service.heroImage.alt}
                          width={service.heroImage.width || 960}
                          height={service.heroImage.height || 640}
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                          fallbackLabel={service.title}
                        />
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
                    >
                      <p className="text-xs font-semibold tracking-wider text-steel-600">
                        {service.index} <span aria-hidden="true">·</span> {service.category}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-xs font-semibold text-navy-900 tabular-nums">
                        {service.capacityHighlight}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                        {service.overviewParagraphs[0]}
                      </p>

                      <ul className="mt-5 space-y-2 text-sm text-ink-secondary">
                        {service.keyCapabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2.5">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-steel-600"
                              aria-hidden="true"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <Link
                          href={`/services/${service.slug}/`}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 whitespace-nowrap"
                        >
                          <span>View Full Service Page</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        <a
                          href={getServiceQuoteUrl(service.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-2 rounded border border-border-hairline bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-surface-slate whitespace-nowrap"
                        >
                          <MessageCircle className="h-4 w-4 text-wa-green" aria-hidden="true" />
                          <span>Quote on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Procurement Cross-Comparison Table */}
      <section className="border-t border-border-hairline bg-surface-slate py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-steel-600">
              <span className="h-[2px] w-5 bg-cta-red" aria-hidden="true" />
              <span>For procurement &amp; engineering teams</span>
            </div>
            <GsapHeading
              as="h2"
              text="Quick service comparison"
              className="mt-3 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl"
            />
          </div>

          <div className="overflow-x-auto rounded-lg border border-border-hairline bg-white">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border-hairline bg-navy-900 text-xs font-semibold tracking-wider text-white">
                  <th className="px-5 py-4">Service</th>
                  <th className="px-5 py-4">Typical Parts / Use Cases</th>
                  <th className="px-5 py-4">Primary Process</th>
                  <th className="px-5 py-4">Capacity</th>
                  <th className="px-5 py-4">Enquiry</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-hairline">
                {SERVICES.map((service) => (
                  <tr key={`row-${service.slug}`} className="hover:bg-surface-slate/60">
                    <td className="px-5 py-4 font-semibold text-navy-900">
                      <Link
                        href={`/services/${service.slug}/`}
                        className="underline decoration-border-hairline underline-offset-4 hover:text-steel-600"
                      >
                        {service.title}
                      </Link>
                    </td>
                    <td className="px-5 py-4 text-ink-secondary">{service.typicalParts}</td>
                    <td className="px-5 py-4 text-ink-secondary">{service.primaryProcess}</td>
                    <td className="px-5 py-4 font-medium text-navy-900 tabular-nums whitespace-nowrap">
                      {service.capacityHighlight}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <a
                        href={getServiceQuoteUrl(service.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cta-red hover:text-cta-red-hover"
                      >
                        <span>Quote</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <PreFooterCta
        headline="Bring us your drawing."
        subline="Share the part file, material grade, batch quantity, and target delivery date. We will advise on process route and quotation details."
      />
    </>
  );
}
