/**
 * Frequently asked questions, verbatim from the mockup (Ondra.dc.html).
 * The CCTV page's questions (faqCctv in the mockup) are added in stage 5.
 */
import type { FaqItem } from './types';

export const FAQ_KICKER = 'Preguntas frecuentes';

export const FAQ_WIFI_TITLE = 'WiFi y redes para eventos.';

export const FAQ_WIFI_INTRO =
  'Todo lo que suele preguntarse una productora antes de contratar el despliegue: alcances, seguridad de la red y qué pasa durante el show.';

export const FAQ_WIFI: readonly FaqItem[] = [
  {
    question: '¿Qué tipo de eventos cubre Ondra live con su servicio de despliegue de Internet y WiFi?',
    paragraphs: [
      'En Ondra live ofrecemos servicios de despliegue de Internet y WiFi para eventos de cualquier escala, brindando conectividad confiable, segura y de alta velocidad. Nos adaptamos a las necesidades específicas de cada cliente y lugar, asegurando cobertura completa, instalación profesional y soporte técnico durante todo el evento. Cubrimos una amplia variedad de eventos, incluyendo:',
    ],
    bullets: [
      { title: 'Festivales y espectáculos al aire libre.' },
      { title: 'Ferias y exposiciones.' },
      { title: 'Eventos corporativos y deportivos.' },
      { title: 'Producciones audiovisuales o transmisiones en vivo (streaming).' },
    ],
  },
  {
    question: '¿Cómo garantizan la seguridad de la red WiFi en un evento?',
    paragraphs: [
      'En Ondra live garantizamos la seguridad de la red WiFi en eventos mediante una combinación de tecnologías, buenas prácticas y monitoreo activo. Nuestra metodología incluye:',
    ],
    bullets: [
      { title: 'Redes segmentadas', text: 'Creamos redes separadas para organización, prensa, invitados y público general, evitando accesos no autorizados.' },
      { title: 'Autenticación segura', text: 'Implementamos métodos como WPA2/WPA3, contraseñas personalizadas o portales cautivos con acceso controlado.' },
      { title: 'Monitoreo en tiempo real', text: 'Supervisamos continuamente la red para detectar y neutralizar comportamientos sospechosos, saturaciones o intentos de intrusión.' },
      { title: 'Soporte técnico dedicado', text: 'Nuestro equipo está presente o disponible durante el evento para intervenir ante cualquier incidente.' },
    ],
  },
  {
    question: '¿Ondra live ofrece monitoreo y gestión de la red durante el evento?',
    paragraphs: [
      'Sí, ofrecemos monitoreo y gestión activa de la red durante todo el evento. Nuestro servicio incluye una supervisión en tiempo real del rendimiento de la red (velocidad, cantidad de usuarios conectados, consumo de ancho de banda, estabilidad), una detección proactiva de incidencias con resolución inmediata, y un equipo técnico dedicado exclusivamente para asegurar que el evento funcione sin interrupciones.',
    ],
  },
];
