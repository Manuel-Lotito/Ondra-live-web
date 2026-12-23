/**
 * Content of the CCTV page (/cctv/), verbatim from the mockup (Ondra.dc.html)
 * with the "CCTV y seguridad" tab active.
 */
import { WHATSAPP_MESSAGES } from './site';
import type { FeatureCard, HeroContent, NumberedItem, SectionText } from './types';
import heroImage from '../assets/hero-cctv.jpg';

export const CCTV_HERO: HeroContent = {
  image: heroImage,
  imageAlt: 'Sala de monitoreo CCTV para eventos',
  kicker: 'CCTV y seguridad para eventos',
  title: 'Cada sector del predio, siempre a la vista.',
  text: 'Instalamos y operamos el circuito cerrado completo de tu evento: cámaras ubicadas por sector, monitoreo en tiempo real, grabación segura en la nube y soporte técnico durante todo el show, desde el montaje hasta el desmontaje.',
  secondary: { href: '#faq', label: 'Ver preguntas frecuentes' },
  pie: 'Eventos de cualquier escala · monitoreo remoto y en sitio',
  whatsappMessage: WHATSAPP_MESSAGES.quote,
};

export const CCTV_SECTION: SectionText = {
  kicker: 'CCTV y seguridad',
  title: 'Tu evento vigilado de punta a punta.',
  intro:
    'En Ondra live entendemos que la seguridad es una de las principales preocupaciones al organizar cualquier tipo de evento. Por eso ofrecemos soluciones avanzadas de CCTV (Circuito Cerrado de Televisión) para garantizar que tu evento esté siempre vigilado, seguro y protegido. Ya sea un evento pequeño o de gran escala, nuestro servicio ofrece una cobertura completa para que puedas disfrutar de tranquilidad y protección en todo momento.',
};

/** Caption above the CCTV cards. */
export const CCTV_CARDS_CAPTION = '¿Por qué elegir el servicio de CCTV de Ondra live?';

export const CCTV_CARDS: readonly FeatureCard[] = [
  { icon: 'monitor-play', title: 'Monitoreo en tiempo real', text: 'Diseñamos el área de monitoreo en tiempo real que tu evento necesita, siempre amparados en tus necesidades específicas.' },
  { icon: 'scan-smiley', title: 'Prevención de incidentes', text: 'A través de la inteligencia artificial se pueden analizar y reconocer rostros en tiempo real para identificar a personas específicas o alertar sobre personas no autorizadas.' },
  { icon: 'video-camera', title: 'Registro de video', text: 'Nuestros proyectos de solución de CCTV permiten registrar videos para posteriores consultas y auditorías.' },
];

export const OPERACION_SECTION = {
  label: 'Cómo operamos el CCTV',
  title: 'Cómo operamos el circuito.',
} as const;

export const OPERACION: readonly NumberedItem[] = [
  { num: '01', title: 'Cámaras ubicadas por sector', text: 'Definimos puntos de cámara según accesos, escenarios, sectores de riesgo y circulación, con la instalación completa y el retiro del material al concluir el evento.' },
  { num: '02', title: 'Almacenamiento seguro en la nube', text: 'Las imágenes se guardan de manera segura y pueden revisarse de forma remota, lo que habilita consultas y auditorías posteriores al evento.' },
  { num: '03', title: 'Acceso remoto desde cualquier dispositivo', text: 'Los organizadores supervisan el evento desde dispositivos móviles o computadoras, incluso sin estar físicamente presentes en el predio.' },
  { num: '04', title: 'Soporte técnico durante el show', text: 'Nuestro equipo acompaña todo el evento para garantizar que el sistema funcione correctamente y ayudar a tomar medidas rápidas ante un incidente.' },
];
