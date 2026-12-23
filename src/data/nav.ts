import type { IconName } from '../icons/names';

/** Pages with a service tab in the header. */
export type ServicePageId = 'wifi' | 'cctv' | 'otros';

/** Every page; 'not-found' (404) has no tab, no in-page links and no contact form. */
export type PageId = ServicePageId | 'not-found';

export interface NavLink {
  href: string;
  label: string;
  icon: IconName;
}

export interface Tab extends NavLink {
  id: ServicePageId;
}

/** Service tabs in the header, verbatim from the mockup. */
export const TABS: readonly Tab[] = [
  { id: 'wifi', label: 'WiFi y redes', icon: 'wifi-high', href: '/' },
  { id: 'cctv', label: 'CCTV y seguridad', icon: 'security-camera', href: '/cctv/' },
  { id: 'otros', label: 'Otros servicios', icon: 'globe', href: '/otros-servicios/' },
];

const SECONDARY_LINKS: Record<ServicePageId, NavLink> = {
  wifi: { href: '#proceso', label: 'Cómo trabajamos', icon: 'path' },
  cctv: { href: '#cctv', label: 'Cómo operamos', icon: 'path' },
  otros: { href: '#unidades', label: 'Unidades de negocio', icon: 'path' },
};

const FAQ_LINK: NavLink = { href: '#faq', label: 'FAQ', icon: 'question' };

/** In-page links shown next to the tabs: the section link, plus FAQ except on "Otros servicios". None on the 404 page. */
export function pageLinks(page: PageId): NavLink[] {
  if (page === 'not-found') return [];
  return page === 'otros' ? [SECONDARY_LINKS[page]] : [SECONDARY_LINKS[page], FAQ_LINK];
}

/** Label of the quote buttons: header and hero CTA, and the contact form's submit. */
export const CTA_LABEL = 'Pedir cotización';

/** "Otros servicios" and the 404 page have no contact form, so their CTA goes to the WiFi page's form. */
export function ctaLink(page: PageId): { href: string; label: string } {
  const hasForm = page === 'wifi' || page === 'cctv';
  return { href: hasForm ? '#contacto' : '/#contacto', label: CTA_LABEL };
}
