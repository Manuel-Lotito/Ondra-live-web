import { CCTV_HERO } from './cctv';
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
  // The mockup only defines meta for the WiFi page: the CCTV page's title and
  // description reuse its hero kicker and text, verbatim.
  cctv: {
    title: `${CCTV_HERO.kicker} | Ondra live`,
    description: CCTV_HERO.text,
  },
  // TODO(stage 6): replace with the "Otros servicios" page's own SEO copy.
  otros: {
    title: 'Otros servicios | Ondra live',
    description: WIFI_DESCRIPTION,
  },
};
