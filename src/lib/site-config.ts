// PLACEHOLDER DOMAIN — change this single constant (or set NEXT_PUBLIC_SITE_URL) before launch
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://YOUR-DOMAIN-PLACEHOLDER.com'
).replace(/\/$/, '');

export const SITE_NAME = 'Rahul Industries';
export const SITE_TAGLINE = 'Precision Engineering Since 1995';
export const FOUNDING_YEAR = '1995';
export const WHATSAPP_NUMBER = '919429311498';
export const PRIMARY_PHONE_DISPLAY = '+91 94293 11498';
export const PRIMARY_CONTACT_NAME = 'Rohan J. Patel';
export const PUBLIC_EMAIL = 'rahulind336@yahoo.co.in';
export const BUSINESS_ADDRESS =
  '336/35/1A, GIDC Industrial Estate, Makarpura, Vadodara, Gujarat 390010, India';
export const SHORT_LOCATION = 'Makarpura GIDC, Vadodara';
export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=336%2F35%2F1A%2C+GIDC+Industrial+Estate%2C+Makarpura%2C+Vadodara+390010';
export const OG_IMAGE_PATH = '/og/rahul-industries-og.jpg';
export const OG_IMAGE_URL = `${SITE_URL}${OG_IMAGE_PATH}`;

export function canonicalUrl(path: string): string {
  if (!path || path === '/') {
    return `${SITE_URL}/`;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized.endsWith('/') ? normalized : `${normalized}/`}`;
}

export const TEAM_CONTACTS = [
  { name: 'Atul T. Patel', phone: '+91 98244 28652', tel: 'tel:+919824428652' },
  { name: 'Jetendra J. Patel', phone: '+91 98982 93549', tel: 'tel:+919898293549' },
  { name: 'Rahul J. Patel', phone: '+91 80008 55580', tel: 'tel:+918000855580' },
  { name: 'Rohan J. Patel', phone: '+91 94293 11498', tel: 'tel:+919429311498', primary: true },
] as const;
