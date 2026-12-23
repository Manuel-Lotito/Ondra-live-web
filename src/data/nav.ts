import type { IconName } from '../icons/names';

export type PageId = 'wifi' | 'cctv' | 'otros';

export interface NavLink {
  href: string;
  label: string;
  icon: IconName;
}

export interface Tab extends NavLink {
  id: PageId;
}

/** Service tabs in the header, verbatim from the mockup. */
export const TABS: readonly Tab[] = [
  { id: 'wifi', label: 'WiFi y redes', icon: 'wifi-high', href: '/' },
  { id: 'cctv', label: 'CCTV y seguridad', icon: 'security-camera', href: '/cctv/' },
  { id: 'otros', label: 'Otros servicios', icon: 'globe', href: '/otros-servicios/' },
];

const SECONDARY_LINKS: Record<PageId, NavLink> = {
  wifi: { href: '#proceso', label: 'Cómo trabajamos', icon: 'path' },
  cctv: { href: '#cctv', label: 'Cómo operamos', icon: 'path' },
  otros: { href: '#unidades', label: 'Unidades de negocio', icon: 'path' },
};

const FAQ_LINK: NavLink = { href: '#faq', label: 'FAQ', icon: 'question' };

/** In-page links shown next to the tabs: the section link, plus FAQ except on "Otros servicios". */
export function pageLinks(page: PageId): NavLink[] {
  return page === 'otros' ? [SECONDARY_LINKS[page]] : [SECONDARY_LINKS[page], FAQ_LINK];
}

/** Label of the quote buttons: header and hero CTA, and the contact form's submit. */
export const CTA_LABEL = 'Pedir cotización';

/** "Otros servicios" has no contact form, so its CTA goes to the WiFi page's form. */
export function ctaLink(page: PageId): { href: string; label: string } {
  return { href: page === 'otros' ? '/#contacto' : '#contacto', label: CTA_LABEL };
}
