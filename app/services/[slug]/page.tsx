import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check, ChevronRight, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  getAllServiceSlugs,
  getRelatedServices,
  getServiceBySlug,
} from '@/src/data/services';
import {
  ORGANIZATION_ID,
  buildBreadcrumbGraphNode,
  buildFaqGraphNode,
  buildOrganizationGraphNode,
  buildPageMetadata,
} from '@/src/lib/seo';
import { BUSINESS_ADDRESS, canonicalUrl } from '@/src/lib/site-config';
import { getComponentQuoteUrl, getServiceQuoteUrl } from '@/src/lib/whatsapp';
import JsonLd from '@/src/components/JsonLd';
import SafePicture from '@/src/components/SafePicture';
import MachinerySection from '@/src/components/MachinerySection';
import FaqAccordion from '@/src/components/FaqAccordion';
import PreFooterCta from '@/src/components/PreFooterCta';
import { ServiceIcon } from '@/src/components/ServiceIcon';
import GsapHeading from '@/src/components/GsapHeading';
import GsapStaggerGrid from '@/src/components/GsapStaggerGrid';
import GsapParallax from '@/src/components/GsapParallax';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: 'Service Not Found | Rahul Industries',
      description: 'The requested manufacturing service page was not found.',
      path: '/services/',
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}/`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = getRelatedServices(service.relatedSlugs);
  const pageUrl = canonicalUrl(`/services/${service.slug}/`);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationGraphNode(),
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: `${service.title} in Vadodara`,
        serviceType: service.primaryProcess,
        description: service.seoDescription,
        url: pageUrl,
        provider: { '@id': ORGANIZATION_ID },
        areaServed: [
          { '@type': 'City', name: 'Vadodara' },
          { '@type': 'State', name: 'Gujarat' },
          { '@type': 'Country', name: 'India' },
        ],
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: getServiceQuoteUrl(service.title),
          serviceLocation: {
            '@type': 'Place',
            name: 'Rahul Industries — Makarpura GIDC',
            address: BUSINESS_ADDRESS,
          },
        },
      },
      buildBreadcrumbGraphNode([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: service.title, path: `/services/${service.slug}/` },
      ]),
      buildFaqGraphNode(service.faqs),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* 1. Service Hero Banner with GSAP Parallax */}
      <section className="bg-navy-band relative overflow-hidden bg-navy-950 text-white">
        <GsapParallax
          yShift={52}
          className="absolute inset-0 -top-6 h-[112%] w-full"
        >
          <img
            src={service.heroImage.lg}
            srcSet={`${service.heroImage.sm} 600w, ${service.heroImage.lg} 960w`}
            sizes="100vw"
            alt={service.heroImage.alt}
            width={service.heroImage.width || 960}
            height={service.heroImage.height || 640}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-full w-full object-cover object-center opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/84 to-navy-900/62"
          />
        </GsapParallax>

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-300">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>
                <Link href="/services/" className="transition-colors hover:text-white">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-white">
                {service.title}
              </li>
            </ol>
          </nav>

          <div className="mt-8 max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-steel-300">
              {service.index} <span aria-hidden="true">·</span> {service.category}
            </p>
            <GsapHeading
              as="h1"
              immediate
              text={`${service.title} in Vadodara`}
              className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl"
            />
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {service.tagline}
            </p>

            {/* Unboxed verified metadata line */}
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-steel-300 tabular-nums">
              {service.specChips.map((chip, idx) => (
                <span key={chip} className="inline-flex items-center gap-3">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-white/30">
                      ·
                    </span>
                  )}
                  <span>{chip}</span>
                </span>
              ))}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={getServiceQuoteUrl(service.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded bg-cta-red px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-cta-red-hover whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Request {service.shortTitle} Quote</span>
              </a>
              <Link
                href="#machinery"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap"
              >
                <span>View Equipment &amp; Specs</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Overview Narrative */}
      <section className="border-b border-border-hairline bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-7">
              {service.overviewParagraphs.map((para, idx) => (
                <p key={idx} className="text-base leading-relaxed text-ink-secondary">
                  {para}
                </p>
              ))}
            </div>
            <div className="rounded-lg border border-border-hairline bg-surface-slate p-6 lg:col-span-5">
              <h2 className="font-display text-sm font-bold tracking-wider text-navy-900">
                KEY CAPABILITIES
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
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
              <p className="mt-5 border-t border-border-hairline pt-4 text-xs text-ink-muted">
                Primary process:{' '}
                <strong className="text-navy-900">{service.primaryProcess}</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Alternating Full-Width Production Workflow Rows (100% Real Photography!) */}
      <section className="bg-surface-slate py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-steel-600">
              <span className="h-[2px] w-5 bg-cta-red" aria-hidden="true" />
              <span>Production workflow</span>
            </div>
            <GsapHeading
              as="h2"
              text={`Step-by-step ${service.shortTitle} process`}
              className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
            />
          </div>

          <GsapStaggerGrid className="space-y-10" stagger={0.08} yOffset={28}>
            {service.workflowSteps.map((stage, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div
                  key={stage.step}
                  className="group grid grid-cols-1 items-center gap-0 overflow-hidden rounded-lg border border-border-hairline bg-white transition-shadow duration-200 hover:shadow-md lg:grid-cols-12"
                >
                  <div
                    className={`aspect-[4/3] w-full overflow-hidden bg-white lg:col-span-5 lg:h-full ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <SafePicture
                      smSrc={stage.image.sm}
                      lgSrc={stage.image.lg}
                      alt={stage.image.alt}
                      width={stage.image.width || 960}
                      height={stage.image.height || 640}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                        stage.image.fit === 'contain'
                          ? 'bg-white object-contain p-4'
                          : 'object-cover'
                      }`}
                      fallbackLabel={stage.title}
                    />
                  </div>

                  <div
                    className={`p-6 sm:p-8 lg:col-span-7 lg:p-10 ${
                      reversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <p className="text-xs font-bold text-cta-red tabular-nums">
                      Step {stage.step}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900">
                      {stage.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                      {stage.description}
                    </p>
                    <ul className="mt-5 space-y-2 text-sm text-ink-secondary">
                      {stage.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-steel-600"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </GsapStaggerGrid>
        </div>
      </section>

      {/* 4. Visual Machinery Card Grid + Toggleable Spec Table */}
      <section id="machinery" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MachinerySection serviceTitle={service.shortTitle} machines={service.machines} />
        </div>
      </section>

      {/* 5. Components & Parts We Manufacture (100% Real Studio/Shop Photos!) */}
      <section className="border-t border-border-hairline bg-surface-slate py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-steel-600">
              <span className="h-[2px] w-5 bg-cta-red" aria-hidden="true" />
              <span>Products &amp; applications</span>
            </div>
            <GsapHeading
              as="h2"
              text="Components we manufacture"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
            />
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Representative part categories produced under {service.title}. Specific
              materials, finishes, and tolerances are confirmed against your drawing.
            </p>
          </div>

          <GsapStaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.components.map((component) => (
              <article
                key={component.name}
                className="group flex flex-col overflow-hidden rounded-lg border border-border-hairline bg-white transition-shadow duration-200 hover:shadow-md"
              >
                <div className="aspect-[3/2] w-full overflow-hidden border-b border-border-hairline bg-white">
                  <SafePicture
                    smSrc={component.image.sm}
                    lgSrc={component.image.lg}
                    alt={component.image.alt}
                    width={component.image.width || 600}
                    height={component.image.height || 400}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.05] ${
                      component.image.fit === 'contain'
                        ? 'bg-white object-contain p-3'
                        : 'object-cover'
                    }`}
                    fallbackLabel={component.name}
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-semibold tracking-wider text-steel-600">
                    {component.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-navy-900">
                    {component.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {component.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs text-ink-muted">
                    {component.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-steel-600"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-5">
                    <a
                      href={getComponentQuoteUrl(component.name, service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-navy-900 transition-colors hover:text-cta-red"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-wa-green" aria-hidden="true" />
                      <span>Ask About This Part</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </GsapStaggerGrid>
        </div>
      </section>

      {/* 6. Materials & Inspection Strip */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-lg border border-border-hairline bg-surface-slate p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-navy-900">
                Materials worked with
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-secondary">
                {service.materials.map((mat) => (
                  <li key={mat} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-steel-600"
                      aria-hidden="true"
                    />
                    <span>{mat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border-hairline bg-surface-slate p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-steel-600" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-navy-900">
                  Quality &amp; inspection support
                </h2>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-secondary">
                {service.inspectionHighlights.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-steel-600"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Service-Specific FAQ Accordion */}
      <section className="border-t border-border-hairline bg-surface-slate py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-steel-600">
                <span className="h-[2px] w-5 bg-cta-red" aria-hidden="true" />
                <span>Service FAQ</span>
              </div>
              <GsapHeading
                as="h2"
                text={`Questions about ${service.shortTitle}`}
                className="mt-3 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl"
              />
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={service.faqs} idPrefix={service.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Related Services Internal Linking */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-2xl font-bold tracking-tight text-navy-900">
              Related manufacturing services
            </h2>
            <Link
              href="/services/"
              className="text-sm font-semibold text-navy-900 underline decoration-border-hairline underline-offset-4 hover:text-steel-600"
            >
              View all 6 services
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}/`}
                className="group flex flex-col overflow-hidden rounded-lg border border-border-hairline bg-surface-slate transition-colors hover:border-steel-600 hover:bg-white"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-border-hairline bg-white">
                  <SafePicture
                    smSrc={item.heroImage.sm}
                    lgSrc={item.heroImage.lg}
                    alt={item.heroImage.alt}
                    width={480}
                    height={300}
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    fallbackLabel={item.shortTitle}
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-steel-600">
                    <ServiceIcon name={item.iconName} className="h-3.5 w-3.5" />
                    <span className="tabular-nums">{item.capacityHighlight}</span>
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-navy-900">
                    {item.shortTitle}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-navy-900 group-hover:text-cta-red">
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Pre-Footer WhatsApp CTA */}
      <PreFooterCta
        serviceName={service.title}
        headline={`Need ${service.shortTitle}?`}
        subline={`Send your drawing, material specification, and quantity for ${service.title}. Our Vadodara team responds directly on WhatsApp.`}
      />
    </>
  );
}
