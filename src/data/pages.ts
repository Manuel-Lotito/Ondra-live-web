import { CCTV_HERO } from './cctv';
import { OTROS_HERO } from './otros';
import type { PageId } from './nav';

export interface PageMeta {
  title: string;
  description: string;
}

/** Meta description of the WiFi page, verbatim from the mockup. */
const WIFI_DESCRIPTION =
  'Despliegue de Internet, WiFi de alta densidad y CCTV para festivales, shows y eventos en Argentina. Diseño de red, instalación y soporte técnico en sitio. Pedí tu cotización.';

export const PAGE_META: Record<PageId, PageMeta> = {
  wifi: {
    title: 'Internet y WiFi para eventos y shows en Argentina | Ondra live',
    description: WIFI_DESCRIPTION,
  },
  // The mockup only defines meta for the WiFi page: the CCTV and "Otros
  // servicios" pages' titles and descriptions reuse their hero kicker and
  // text, verbatim.
  cctv: {
    title: `${CCTV_HERO.kicker} | Ondra live`,
    description: CCTV_HERO.text,
  },
  otros: {
    title: `${OTROS_HERO.kicker} | Ondra live`,
    description: OTROS_HERO.text,
  },
  'not-found': {
    title: 'Página no encontrada | Ondra live',
    description: 'La página que buscás no existe o cambió de dirección.',
  },
};

/**
 * Copy of the 404 page. NEW copy: the mockup has no 404 page, so these texts
 * were written for this site and are not in Ondra.dc.html.
 */
export const NOT_FOUND = {
  title: 'Página no encontrada',
  text: 'La página que buscás no existe o cambió de dirección.',
  link: { href: '/', label: 'Volver al inicio' },
} as const;
