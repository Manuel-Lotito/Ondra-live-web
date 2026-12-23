/**
 * Frequently asked questions, verbatim from the mockup (Ondra.dc.html):
 * faqWifi for the WiFi page and faqCctv for the CCTV page.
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

export const FAQ_CCTV_TITLE = 'CCTV para shows y eventos.';

export const FAQ_CCTV_INTRO =
  'La empresa ha evolucionado con las tendencias del sector, integrando soluciones tecnológicas innovadoras, como sistemas CCTV para shows y eventos, para garantizar la seguridad y el control de los mismos.';

export const FAQ_CCTV: readonly FaqItem[] = [
  {
    question: '¿Cómo funciona el servicio de CCTV de Ondra live?',
    paragraphs: [
      'El servicio de CCTV incluye la instalación de cámaras de seguridad estratégicamente ubicadas, que permiten realizar un monitoreo continuo en tiempo real de tus shows y eventos. Las imágenes se almacenan de manera segura en la nube y pueden ser revisadas de manera remota. Además, contamos con soporte técnico durante todo el evento para garantizar que el sistema funcione correctamente.',
    ],
  },
  {
    question: '¿Cuáles son los beneficios de este servicio?',
    paragraphs: [
      'El servicio de CCTV para eventos ofrece una serie de beneficios tanto para los organizadores como para los asistentes. Uno de los principales es la mejora de la seguridad, ya que permite monitorear en tiempo real todo lo que sucede en el evento.',
      'Por otra parte, una de las grandes ventajas del servicio de CCTV es su flexibilidad y accesibilidad. Los sistemas permiten monitorear las cámaras de seguridad remotamente desde dispositivos móviles o computadoras, lo que brinda a los organizadores la posibilidad de supervisar el evento desde cualquier lugar, incluso si no están físicamente presentes en el lugar.',
      'El servicio de CCTV optimiza la logística, mejora la experiencia de los asistentes y facilita la gestión de emergencias y el cumplimiento de normativas, convirtiéndolo en una herramienta indispensable para el éxito de cualquier evento.',
    ],
  },
  {
    question: '¿El sistema de CCTV de Ondra live es adecuado para eventos grandes?',
    paragraphs: [
      'Sí, nuestro sistema de CCTV está diseñado para cubrir eventos de cualquier tamaño. Desde reuniones pequeñas hasta grandes conciertos o festivales, podemos ofrecer una solución de seguridad eficaz y adaptada a tus necesidades.',
    ],
  },
  {
    question: '¿Qué pasa si hay un incidente durante el evento?',
    paragraphs: [
      'En caso de que ocurra un incidente, nuestras cámaras grabarán todo lo que suceda y te proporcionaremos acceso a las grabaciones.',
      'Además, nuestro equipo de soporte estará disponible para ayudarte a tomar medidas rápidas y efectivas.',
    ],
  },
];
