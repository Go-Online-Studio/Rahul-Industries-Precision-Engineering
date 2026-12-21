import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, MessageCircle } from 'lucide-react';
import {
  ENGINEERING_ADVANTAGES,
  HOME_FAQS,
  INDUSTRIES_SERVED,
  KPI_STATS,
  MAJOR_CLIENTS,
  WORKFLOW_STEPS,
} from '@/src/data/company';
import { SERVICES } from '@/src/data/services';
import {
  buildFaqGraphNode,
  buildLocalBusinessGraphNode,
  buildOrganizationGraphNode,
  buildPageMetadata,
  buildWebSiteGraphNode,
} from '@/src/lib/seo';
import { getGeneralQuoteUrl, getServiceQuoteUrl } from '@/src/lib/whatsapp';
import { SITE_NAME, SITE_URL } from '@/src/lib/site-config';
import JsonLd from '@/src/components/JsonLd';
import FaqAccordion from '@/src/components/FaqAccordion';
import PreFooterCta from '@/src/components/PreFooterCta';
import SafePicture from '@/src/components/SafePicture';
import { IndustryIcon, ServiceIcon } from '@/src/components/ServiceIcon';
import MachineParkTable from '@/src/components/MachineParkTable';
import HeroCarousel from '@/src/components/HeroCarousel';
import GsapHeading from '@/src/components/GsapHeading';
import GsapStaggerGrid from '@/src/components/GsapStaggerGrid';
import GsapParallax from '@/src/components/GsapParallax';
import GsapCounter from '@/src/components/GsapCounter';

export const metadata: Metadata = buildPageMetadata({
  title: `${SITE_NAME} — Precision Engineering & Custom Tooling | Vadodara`,
  description:
    'Precision engineering in Makarpura GIDC, Vadodara since 1995. VMC & CNC machining, wire-cut EDM, moulds, dies, fixtures, and plastic injection moulding.',
  path: '/',
});

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationGraphNode(),
      buildLocalBusinessGraphNode(),
      buildWebSiteGraphNode(),
      buildFaqGraphNode(HOME_FAQS),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* 1. Auto-Sliding Touch-Swipe Hero Carousel (Video Slide 1 renders the single H1) */}
      <HeroCarousel />

      {/* 2. KPI / Trust Strip with GSAP Count-Up */}
      <section aria-label="Verified company metrics" className="border-b border-border-hairline bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
            {KPI_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={idx > 0 ? 'lg:border-l lg:border-border-hairline lg:pl-8' : ''}
              >
                <dt className="font-display text-3xl font-bold tracking-tight text-navy-900 tabular-nums sm:text-4xl">
                  <GsapCounter value={stat.value} />
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-ink-primary">{stat.label}</dd>
                <p className="mt-0.5 text-xs text-ink-muted">{stat.sublabel}</p>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-xs text-ink-muted">
            *Machine counts as listed in the current Rahul Industries company-profile presentation.
            Confirm current availability per enquiry.
          </p>
        </div>
      </section>

      {/* 3. ZERO-CLICK 2×3 Manufacturing Services Photographic Grid */}
      <section id="services" className="bg-surface-slate py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-steel-600">
                <span className="h-[2px] w-5 bg-cta-red" aria-hidden="true" />
                <span>What we do</span>
              </div>
              <GsapHeading
                as="h2"
                text="Manufacturing services"
                accentText="under one roof."
                className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
              />
            </div>
            <Link
              href="/services/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-border-hairline underline-offset-4 transition-colors hover:text-steel-600 hover:decoration-steel-600 whitespace-nowrap"
            >
              <span>View services hub &amp; comparison</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <GsapStaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                className="group flex h-full w-full flex-col overflow-hidden rounded-lg border border-border-hairline bg-white transition-shadow duration-200 hover:shadow-lg"
              >
                {/* Photographic card header */}
                <Link
                  href={`/services/${service.slug}/`}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border-hairline bg-white"
                  aria-label={`View ${service.title}`}
                >
                  <SafePicture
                    smSrc={service.heroImage.sm}
                    lgSrc={service.heroImage.lg}
                    alt={service.heroImage.alt}
                    width={600}
                    height={375}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    fallbackLabel={service.title}
                  />
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wider text-steel-600">
                      <ServiceIcon name={service.iconName} className="h-3.5 w-3.5" />
                      <span>{service.category}</span>
                    </span>
                    <span className="text-xs font-semibold text-ink-muted tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-navy-900">
                    <Link
                      href={`/services/${service.slug}/`}
                      className="transition-colors hover:text-steel-600 focus-visible:rounded"
                    >
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {service.cardDescription}
                  </p>

                  <p className="mt-4 border-t border-border-hairline pt-3.5 text-xs font-semibold text-navy-900 tabular-nums">
                    {service.capacityHighlight}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                    <Link
                      href={`/services/${service.slug}/`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-navy-900 transition-colors hover:text-cta-red whitespace-nowrap"
                    >
                      <span>Explore Service</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                    <a
                      href={getServiceQuoteUrl(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Quick WhatsApp quote for ${service.title}`}
                      title={`Quote ${service.title} on WhatsApp`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border-hairline text-wa-green transition-colors hover:border-wa-green hover:bg-wa-green/5"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </GsapStaggerGrid>
        </div>
      </section>

      {/* 4. Who We Are Split Section — Sleek Dual-Photo Editorial Composition with Parallax */}
      <section id="who-we-are" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-steel-600">
                <span className="h-[2px] w-5 bg-cta-red" aria-hidden="true" />
                <span>Engineered in Vadodara</span>
              </div>
              <GsapHeading
                as="h2"
                text="Ideas take shape"
                accentText="in the details."
                className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
              />
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary">
                Established in 1995 in Makarpura GIDC, Vadodara, Rahul Industries is a
                precision engineering and manufacturing business serving customers across
                India. Our facility combines VMC machining, CNC turning, wire-cut EDM, EDM
                sparking, custom tooling, plastic injection moulding, and dimensional
                inspection instruments.
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
                From a single drawing-led engineering component to a custom mould, die, or
                fixture requirement, our team brings practical problem-solving and a
                versatile machine shop to every conversation.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border-hairline pt-5 text-xs font-semibold tracking-wider text-ink-muted">
                <span>Est. 1995</span>
                <span aria-hidden="true">/</span>
                <span>Makarpura GIDC, Vadodara</span>
                <span aria-hidden="true">/</span>
                <span>Serving India</span>
              </div>
            </div>

            <div className="relative lg:col-span-6">
              <div className="overflow-hidden rounded-lg border border-border-hairline bg-surface-slate">
                <GsapParallax yShift={28}>
                  <SafePicture
                    smSrc="/images/vmc-cnc-sm.webp"
                    lgSrc="/images/vmc-cnc-lg.webp"
                    alt="Rahul Industries VMC machining center and CNC turning floor in Vadodara"
                    width={960}
                    height={640}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="aspect-[4/3] w-full scale-105 object-cover"
                    fallbackLabel="VMC & CNC Machining Shop"
                  />
                </GsapParallax>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:-mt-12 sm:ml-6 sm:mr-6 sm:relative sm:z-10">
                <div className="overflow-hidden rounded-lg border border-border-hairline bg-white shadow-md">
                  <SafePicture
                    smSrc="/images/moulds-tooling-sm.webp"
                    lgSrc="/images/moulds-tooling-lg.webp"
                    alt="Precision steel plastic injection mould base cutaway"
                    width={600}
                    height={450}
                    sizes="(max-width: 640px) 50vw, 240px"
                    className="aspect-[4/3] w-full object-cover"
                    fallbackLabel="Custom Mould Tooling"
                  />
                </div>
                <div className="overflow-hidden rounded-lg border border-border-hairline bg-white shadow-md">
                  <SafePicture
                    smSrc="/images/parts-packshot-sm.webp"
                    lgSrc="/images/parts-packshot-lg.webp"
                    alt="Assorted CNC-machined brackets, turned shafts, flange, die insert, and plastic housings"
                    width={600}
                    height={450}
                    sizes="(max-width: 640px) 50vw, 240px"
                    className="aspect-[4/3] w-full object-cover"
                    fallbackLabel="Precision Components"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us / Engineering Advantages + Machine Park */}
      <section id="capabilities" className="border-t border-border-hairline bg-surface-slate py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-lg border border-border-hairline bg-white">
                <GsapParallax yShift={28} className="h-full">
                  <SafePicture
                    smSrc="/images/quality-vmm-sm.webp"
                    lgSrc="/images/quality-vmm-lg.webp"
                    alt="Optical Vision Measuring Machine inspecting a machined steel component with digital micrometer"
                    width={960}
                    height={640}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="aspect-[4/3] h-full w-full scale-105 object-cover lg:aspect-auto"
                    fallbackLabel="VMM-CMM Dimensional Inspection"
                  />
                </GsapParallax>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-steel-600">
                <span className="h-[2px] w-5 bg-cta-red" aria-hidden="true" />
                <span>Why buyers work with us</span>
              </div>
              <GsapHeading
                as="h2"
                text="Built around"
                accentText="practical engineering."
                className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
              />

              <ul className="mt-8 divide-y divide-border-hairline border-y border-border-hairline">
                {ENGINEERING_ADVANTAGES.map((item) => (
                  <li key={item.number} className="flex items-start gap-4 py-5">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded bg-steel-600 text-xs font-bold text-white tabular-nums">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-navy-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Filterable Machine Park Reference Table */}
          <div className="mt-16 border-t border-border-hairline pt-12">
            <div className="mb-6 max-w-2xl">
              <h3 className="font-display text-2xl font-bold tracking-tight text-navy-900">
                Equipment &amp; machine park summary
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                All machines listed in the Rahul Industries company profile and 2025 equipment
                schedule. Filter by process category to review capacity.
              </p>
            </div>
            <MachineParkTable />
          </div>
        </div>
      </section>

      {/* 6. 4-Step Workflow */}
      <section id="process" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-steel-600">
                <span className="h-[2px] w-5 bg-cta-red" aria-hidden="true" />
                <span>How we work</span>
              </div>
              <GsapHeading
                as="h2"
                text="A clearer path"
                accentText="to production."
                className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
              />
            </div>
            <p className="text-sm text-ink-muted">
              A practical conversation at every stage of the job.
            </p>
          </div>

          <GsapStaggerGrid className="mt-10 grid grid-cols-1 gap-8 border-t border-border-hairline pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.number} className="flex flex-col">
                <span className="font-display text-sm font-bold text-cta-red tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-navy-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {step.description}
                </p>
              </div>
            ))}
          </GsapStaggerGrid>
        </div>
      </section>

      {/* 7. Industries Served & Major Clients (Deep Navy Authority Band) */}
      <section id="industries" className="bg-navy-band bg-navy-900 py-16 text-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-steel-300">
                <span className="h-[2px] w-5 bg-cta-red" aria-hidden="true" />
                <span>Industries served</span>
              </div>
              <GsapHeading
                as="h2"
                text="Precision has a place"
                accentText="in every industry."
                accentClassName="text-steel-300"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              />
            </div>
            <p className="text-sm text-slate-300">
              Drawing-led work for varied engineering sectors.
            </p>
          </div>

          <GsapStaggerGrid className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_SERVED.map((industry) => (
              <article
                key={industry.id}
                className="flex flex-col rounded-lg border border-white/12 bg-white/[0.04] p-6 transition-colors duration-200 hover:border-steel-300/40 hover:bg-white/[0.07]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-steel-300">
                  <IndustryIcon name={industry.iconName} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {industry.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {industry.description}
                </p>
                <p className="mt-auto pt-4 text-xs font-medium text-steel-300">
                  Examples: {industry.examples}
                </p>
              </article>
            ))}

            {/* Major Clients proof card */}
            <div className="flex flex-col justify-between rounded-lg border border-steel-300/30 bg-navy-800 p-6">
              <div>
                <p className="text-xs font-semibold tracking-wider text-steel-300">
                  Company profile clients
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-white">
                  Experience across organisations
                </h3>
                <ul className="mt-4 divide-y divide-white/10 text-xs font-semibold tracking-wide text-slate-200">
                  {MAJOR_CLIENTS.map((client) => (
                    <li key={client} className="flex items-center gap-2 py-2">
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-steel-300"
                        aria-hidden="true"
                      />
                      <span>{client}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-3 text-[11px] text-slate-400">
                Listed among major clients in the company profile.
              </p>
            </div>
          </GsapStaggerGrid>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <section id="faq" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-steel-600">
                <span className="h-[2px] w-5 bg-cta-red" aria-hidden="true" />
                <span>For engineers &amp; buyers</span>
              </div>
              <GsapHeading
                as="h2"
                text="Good questions."
                accentText="Clear answers."
                breakBeforeAccent
                className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
              />
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                Start with a drawing, a material specification, or a quick question on
                WhatsApp.
              </p>
              <a
                href={getGeneralQuoteUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-border-hairline underline-offset-4 transition-colors hover:text-steel-600"
              >
                <span>Ask our team on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={HOME_FAQS} idPrefix="home-faq" />
              <p className="sr-only">Canonical reference: {SITE_URL}/</p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Pre-Footer WhatsApp CTA Banner */}
      <PreFooterCta />
    </>
  );
}
