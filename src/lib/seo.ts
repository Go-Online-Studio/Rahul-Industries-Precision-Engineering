import type { Metadata } from 'next';
import {
  BUSINESS_ADDRESS,
  FOUNDING_YEAR,
  GOOGLE_MAPS_URL,
  OG_IMAGE_URL,
  PRIMARY_PHONE_DISPLAY,
  PUBLIC_EMAIL,
  SITE_NAME,
  SITE_URL,
  canonicalUrl,
} from './site-config';

export interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogImage = OG_IMAGE_URL,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const url = canonicalUrl(path);

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: SITE_NAME,
      title,
      description,
      url,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — Precision Engineering in Makarpura GIDC, Vadodara`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export function safeJsonLdStringify(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function buildOrganizationGraphNode() {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    foundingDate: FOUNDING_YEAR,
    email: PUBLIC_EMAIL,
    telephone: PRIMARY_PHONE_DISPLAY,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/web-app-manifest-192x192.png`,
      width: 192,
      height: 192,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '336/35/1A, GIDC Industrial Estate, Makarpura',
      addressLocality: 'Vadodara',
      addressRegion: 'Gujarat',
      postalCode: '390010',
      addressCountry: 'IN',
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: PRIMARY_PHONE_DISPLAY,
        email: PUBLIC_EMAIL,
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Gujarati'],
      },
    ],
  };
}

export function buildLocalBusinessGraphNode() {
  return {
    '@type': 'LocalBusiness',
    '@id': LOCAL_BUSINESS_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    image: OG_IMAGE_URL,
    telephone: PRIMARY_PHONE_DISPLAY,
    email: PUBLIC_EMAIL,
    description:
      'Precision engineering, VMC & CNC machining, wire-cut EDM, custom moulds, dies, jigs, fixtures, plastic injection moulding, and dimensional inspection in Makarpura GIDC, Vadodara since 1995.',
    foundingDate: FOUNDING_YEAR,
    hasMap: GOOGLE_MAPS_URL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '336/35/1A, GIDC Industrial Estate, Makarpura',
      addressLocality: 'Vadodara',
      addressRegion: 'Gujarat',
      postalCode: '390010',
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'City', name: 'Vadodara' },
      { '@type': 'State', name: 'Gujarat' },
      { '@type': 'Country', name: 'India' },
    ],
    parentOrganization: { '@id': ORGANIZATION_ID },
    priceRange: 'By quotation',
    knowsAbout: [
      'VMC Machining',
      'CNC Turning',
      'Wire-Cut EDM',
      'EDM Sparking',
      'Plastic Injection Moulds',
      'Rubber Moulds Tooling',
      'Cutting and Bending Tools',
      'Jigs and Fixtures',
      'Plastic Injection Moulding',
      'Dimensional Inspection',
    ],
  };
}

export function buildWebSiteGraphNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: `${SITE_NAME} — Precision Engineering Since 1995 (${BUSINESS_ADDRESS})`,
    publisher: { '@id': ORGANIZATION_ID },
    inLanguage: 'en-IN',
  };
}

export function buildBreadcrumbGraphNode(items: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildFaqGraphNode(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
