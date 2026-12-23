/**
 * Content of the "Otros servicios" page (/otros-servicios/), verbatim from
 * the mockup (Ondra.dc.html) with the "Otros servicios" tab active.
 */
import { WHATSAPP_MESSAGES } from './site';
import type { BusinessUnit, HeroContent } from './types';
import heroImage from '../assets/hero-otros.webp';

export const OTROS_HERO: HeroContent = {
  image: heroImage,
  imageAlt: 'Ciudad de noche con íconos de conectividad y servicios tecnológicos',
  kicker: 'Otras unidades de negocio de Ondra',
  title: 'Más de 20 años resolviendo tecnología, también fuera del escenario.',
  text: 'Ondra live es la unidad de eventos de Ondra, empresa de soporte IT de Buenos Aires. Además de conectar shows y festivales, el grupo da soporte IT a empresas y desarrolla Axessa, un portal cautivo WiFi para negocios.',
  secondary: { href: '#unidades', label: 'Ver unidades de negocio' },
  pie: '20+ años de experiencia · 250+ proyectos finalizados',
  whatsappMessage: WHATSAPP_MESSAGES.info,
};

export const UNIDADES_SECTION = {
  kicker: 'Unidades de negocio',
  title: 'Conocé las otras áreas de Ondra.',
} as const;

export const UNIDADES: readonly BusinessUnit[] = [
  {
    icon: 'headset',
    name: 'Ondra',
    title: 'Soporte IT para empresas',
    text: 'Soporte técnico, infraestructura y proyectos IT a medida para pymes y empresas, con más de 20 años de experiencia en Buenos Aires.',
    link: { href: 'https://ondra.com.ar/', label: 'Visitar ondra.com.ar' },
  },
  {
    icon: 'wifi-high',
    name: 'Axessa',
    title: 'Portal cautivo WiFi para negocios',
    text: 'Convierte el WiFi de hoteles, restaurantes, gimnasios y comercios en una herramienta de marketing: datos de visitantes, correos automáticos y reseñas en Google.',
    link: { href: 'https://axessa.com.ar/', label: 'Visitar axessa.com.ar' },
  },
];
