/**
 * Site-wide configuration.
 *
 * SITE_URL is the single source of truth for the production domain. The final
 * domain is not defined yet: update it here once it is, and set INDEXABLE to
 * true so search engines can index the site.
 */
export const SITE_URL = 'https://ondra.live';

/** Keep false (noindex) until the final domain is defined. */
export const INDEXABLE = false;

export const SITE_NAME = 'Ondra live';

export const CONTACT = {
  email: 'info@ondra.live',
  phone: '+54 11 5263-3500',
  whatsapp: '5491152633500',
} as const;

/** Prefilled WhatsApp messages, verbatim from the mockup: `quote` for the WiFi and CCTV pages and the contact form, `info` for "Otros servicios". */
export const WHATSAPP_MESSAGES = {
  quote: 'Hola Ondra live, quiero una cotización para el despliegue de red de mi evento.',
  info: 'Hola Ondra, quiero información sobre sus servicios.',
} as const;

/** Builds a wa.me link to CONTACT.whatsapp with a prefilled message. */
export function whatsappUrl(message: string): string {
  const digits = CONTACT.whatsapp.replace(/[^0-9]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Footer line, verbatim from the mockup. */
export const FOOTER_TAGLINE = 'WiFi, redes y CCTV para shows y eventos · Buenos Aires, Argentina';
