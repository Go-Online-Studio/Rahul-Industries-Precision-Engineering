import { WHATSAPP_NUMBER } from './site-config';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export function getGeneralQuoteUrl(): string {
  return buildWhatsAppUrl(
    'Hello Rahul Industries, I would like to discuss a manufacturing requirement / request a quote.'
  );
}

export function getServiceQuoteUrl(serviceName: string): string {
  return buildWhatsAppUrl(
    `Hello Rahul Industries, I am interested in ${serviceName}. Please share lead time and quotation details.`
  );
}

export function getComponentQuoteUrl(componentName: string, serviceName: string): string {
  return buildWhatsAppUrl(
    `Hello Rahul Industries, I would like to enquire about ${componentName} under ${serviceName}. Please advise on drawing review and lead time.`
  );
}

export function getProcessQuoteUrl(): string {
  return buildWhatsAppUrl(
    'Hello Rahul Industries, I have an engineering drawing ready to share for feasibility review and quotation.'
  );
}
