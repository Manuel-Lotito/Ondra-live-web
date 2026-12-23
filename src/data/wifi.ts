/**
 * Content of the WiFi page (/), verbatim from the mockup (Ondra.dc.html).
 * Data the mockup defines but does not render is not ported.
 */
import type { ImageMetadata } from 'astro';
import type { HeroContent, NumberedItem, SectionText } from './types';
import heroImage from '../assets/hero-wifi.jpg';
import airbag from '../assets/eventos/airbag.webp';
import bsasCumbia from '../assets/eventos/bsasscumbia.webp';
import cattaneo from '../assets/eventos/cattaneo.webp';
import kendrick from '../assets/eventos/kend.webp';
import laRenga from '../assets/eventos/la_renga.webp';
import linkinPark from '../assets/eventos/linkinp.webp';
import losPiojos from '../assets/eventos/los_piojos.webp';
import bocelli from '../assets/eventos/sm-andre.png';
import cosquin from '../assets/eventos/sm-cosquin.png';
import duaLipa from '../assets/eventos/sm-dua.png';
import gunsNRoses from '../assets/eventos/sm-gnr.png';
import imagineDragons from '../assets/eventos/sm-id.png';
import premierPadel from '../assets/eventos/sm-premier_padel_buenos_aires_p1.png';
import sting from '../assets/eventos/sting.webp';
import theDriverEra from '../assets/eventos/tde.webp';
import theCult from '../assets/eventos/thecult.webp';
import ultra from '../assets/eventos/ultra.webp';

export interface Poster {
  image: ImageMetadata;
  alt: string;
}

export interface Spec {
  title: string;
  text: string;
}

export interface Step extends NumberedItem {
  timing: string;
}

export interface Case {
  type: string;
  name: string;
  text: string;
}

export const WIFI_HERO: HeroContent = {
  image: heroImage,
  imageAlt: 'Vista aérea de un festival con despliegue de WiFi',
  kicker: 'Despliegue de red para shows en vivo',
  title: 'Despliegue de Internet, redes y WiFi para eventos',
  text: 'En Ondra live nos especializamos en ofrecer soluciones avanzadas para el despliegue de Internet y WiFi en eventos de cualquier tamaño y tipo. Nuestra misión es garantizar que los asistentes disfruten de una experiencia digital fluida y sin interrupciones.',
  secondary: { href: '#casos', label: 'Ver casos' },
  pie: 'Operando desde Argentina · festivales, estadios y eventos masivos',
};

export const POSTERS_SECTION = {
  label: 'Eventos',
  kicker: 'Shows y festivales donde desplegamos nuestro servicio',
} as const;

const posterAlt = (event: string) => `Afiche de ${event}, evento con conectividad de Ondra live`;

/** Event posters, in the mockup's order. */
export const POSTERS: readonly Poster[] = (
  [
    [cosquin, 'Cosquín Rock 25'],
    [duaLipa, 'Dua Lipa — Radical Optimism Tour'],
    [kendrick, 'Kendrick Lamar — Grand National Tour'],
    [linkinPark, 'Linkin Park — From Zero World Tour'],
    [gunsNRoses, "Guns N' Roses"],
    [imagineDragons, 'Imagine Dragons — Loom World Tour'],
    [bocelli, 'Andrea Bocelli — Live in Concert'],
    [sting, 'Sting 3.0'],
    [ultra, 'Ultra Buenos Aires'],
    [bsasCumbia, 'Festival Buenos Aires Cumbia'],
    [laRenga, 'La Renga'],
    [losPiojos, 'Los Piojos'],
    [airbag, 'Airbag'],
    [theCult, "The Cult — L'América"],
    [theDriverEra, 'The Driver Era — Obsession Tour'],
    [cattaneo, 'Hernán Cattaneo — Sunsetstrip'],
    [premierPadel, 'Premier Padel Buenos Aires P1'],
  ] as const
).map(([image, event]) => ({ image, alt: posterAlt(event) }));

export const CAPACIDADES_SECTION: SectionText = {
  kicker: 'Capacidades',
  title: 'Una red diseñada para el predio, no adaptada a él.',
  intro:
    'Todo comienza con un estudio del lugar, donde se analiza la cobertura de señal, se realiza un plano del espacio, se identifica cuántos clientes hay en cada sector y se calcula la capacidad de espectro necesaria. A partir de esta información se diseña y planifica todo lo demás.',
};

export const CAPACIDADES: readonly NumberedItem[] = [
  { num: '01', title: 'Estudio del lugar y diseño de la red', text: 'Comenzamos analizando el espacio donde se realizará el evento. Estudiamos la cobertura de señal, elaboramos planos para identificar cómo llegará la conexión a cada sector, calculamos cuántas personas estarán conectadas al mismo tiempo y determinamos la capacidad de conexión necesaria. Con esta información definimos cómo se organizará la red, qué equipos y materiales necesitaremos y cómo se distribuirán las señales, antes de comenzar con la instalación.' },
  { num: '02', title: 'Wi-Fi para grandes cantidades de personas', text: 'Diseñamos e instalamos una red Wi-Fi preparada para soportar miles de personas conectadas al mismo tiempo. Distribuimos los equipos y las antenas estratégicamente para lograr una buena cobertura, evitar interferencias y mantener una conexión estable. Además, creamos redes independientes para el público, el personal de producción y la prensa.' },
  { num: '03', title: 'Conexiones dedicadas y sistemas de respaldo', text: 'Instalamos una conexión principal de fibra óptica exclusiva para el evento y preparamos sistemas alternativos de conexión, como enlaces inalámbricos, redes móviles 4G/5G o conexión satelital. De esta manera, si la conexión principal falla, el sistema activa automáticamente una alternativa para evitar interrupciones.' },
  { num: '04', title: 'Redes exclusivas para tareas importantes', text: 'Creamos redes independientes para los sistemas fundamentales del evento, como la venta de entradas, las acreditaciones, los pagos en barras y puestos de merchandising, los molinetes de acceso y las comunicaciones internas. Así garantizamos que estas tareas tengan prioridad y funcionen correctamente, sin verse afectadas por la cantidad de personas conectadas al Wi-Fi del público.' },
  { num: '05', title: 'Conectividad para transmisiones en vivo', text: 'Preparamos conexiones exclusivas y estables para transmisiones en vivo, equipos de televisión, productoras y unidades móviles. También supervisamos constantemente la calidad de la conexión para evitar cortes, demoras o problemas de imagen y sonido durante las transmisiones.' },
  { num: '06', title: 'Monitoreo y soporte técnico durante todo el evento', text: 'Contamos con un equipo técnico propio en el lugar, desde el inicio del montaje hasta el desmontaje del evento. Supervisamos el funcionamiento de toda la red en tiempo real, contamos con equipos de repuesto para resolver cualquier inconveniente y brindamos soporte técnico las 24 horas. Una vez finalizado el evento, entregamos un informe con los resultados y las estadísticas de uso de la red.' },
];

export const ESPECIFICACIONES_SECTION: SectionText = {
  kicker: 'Especificaciones técnicas del servicio',
  title: 'Qué incluye el despliegue.',
};

export const ESPECIFICACIONES: readonly Spec[] = [
  { title: 'Servicio de conectividad WiFi', text: 'Diseñamos e implementamos soluciones inalámbricas de acuerdo a las necesidades del proyecto. Contamos con dispositivos emisores de señales de corto, mediano y largo alcance. También configuramos conexiones ocultas para evitar intrusiones que intercepten la señal y así mantener la óptima estabilidad del servicio.' },
  { title: 'Efectividad y compromiso', text: 'La especial dedicación en la instancia de planificación previa nos permite lograr la eficiencia de la infraestructura IT diseñada. Al mismo tiempo, asumimos el compromiso de tomar el proyecto como si fuera propio.' },
  { title: 'Redes de alta velocidad', text: 'Proporcionamos conexiones de fibra óptica, 4G/5G y WiFi 6 para garantizar alta velocidad y ancho de banda.' },
  { title: 'Conexiones seguras', text: 'Implementamos protocolos avanzados de seguridad (WPA3, VPNs, Firewall) para proteger tanto los datos del evento como la privacidad de los asistentes.' },
  { title: 'Infraestructuras de alto rendimiento', text: 'Realizamos la instalación completa del cableado necesario para el desarrollo del proyecto, retirando el material al concluir. Utilizamos enlaces de fibra óptica para ampliar la capacidad de transmisión de datos, garantizando estabilidad incluso en condiciones climáticas adversas.' },
  { title: 'Monitoreo y gestión 24/7', text: 'Supervisión continua de la red para detectar y solucionar problemas en tiempo real.' },
  { title: 'Análisis y planificación personalizada', text: 'Estudiamos el espacio del evento, el número estimado de usuarios y el tipo de actividad para diseñar una infraestructura adecuada.' },
];

export const PROCESO_SECTION: SectionText = {
  kicker: 'Cómo trabajamos',
  title: 'De la planimetría al desmontaje.',
};

export const PROCESO: readonly Step[] = [
  { num: '01', title: 'Relevamiento', text: 'Visita al predio, medición de RF y ruido, revisión de acometidas existentes y definición de sectores críticos.', timing: '4 a 8 semanas antes' },
  { num: '02', title: 'Diseño y anteproyecto', text: 'Topología, cantidad de APs y enlaces, plan de direccionamiento y presupuesto cerrado con alternativas de redundancia.', timing: '1 semana' },
  { num: '03', title: 'Montaje y pruebas', text: 'Tendidos, energía, cableado y configuración. Pruebas de carga sintética por sector antes de la apertura de puertas.', timing: 'Se define en función del evento' },
  { num: '04', title: 'Show y desmontaje', text: 'NOC en sitio durante todo el evento, guardia por turnos, desmontaje ordenado y reporte final de métricas.', timing: 'Durante y post' },
];

export const CASOS_SECTION: SectionText = {
  kicker: 'Casos',
  title: 'Eventos donde la red ya se probó.',
};

export const CASOS: readonly Case[] = [
  { type: 'Festival', name: 'Lollapalooza Argentina', text: 'Cobertura completa del predio: red de producción, acreditación, prensa, TPV de barras y Wi-Fi de cortesía en sectores VIP, con enlace redundante y NOC de tres días.' },
  { type: 'Estadio', name: 'Eventos en estadios', text: 'Soluciones de conectividad para eventos y espectáculos en estadios, adaptadas a las necesidades de cada espacio. Instalamos redes para el público, los equipos de producción, los sistemas de acceso, los puntos de venta y las transmisiones en vivo.' },
  { type: 'Evento público', name: 'Eventos de Ciudad', text: 'Espacios abiertos sin infraestructura previa: enlaces inalámbricos punto a punto, energía autónoma y cobertura para operativos, prensa y streaming oficial.' },
];
