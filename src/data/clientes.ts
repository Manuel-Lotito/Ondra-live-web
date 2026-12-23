/**
 * Client logos strip, verbatim from the mockup (Ondra.dc.html). Shared by the
 * WiFi and CCTV pages.
 */
import type { ClientLogo } from './types';
import buena from '../assets/clientes/buena.png';
import dalePlay from '../assets/clientes/dale-play.png';
import dfEntertainment from '../assets/clientes/df-ent.png';
import enVivo from '../assets/clientes/en-vivo.png';
import gcba from '../assets/clientes/gcba.png';
import move from '../assets/clientes/move.png';
import rdp from '../assets/clientes/rdp.png';

export const CLIENTES_SECTION = {
  label: 'Clientes',
  heading: 'Productoras, marcas y organismos que confían la red a Ondra live',
} as const;

/** In the mockup's order. */
export const CLIENTES: readonly ClientLogo[] = [
  { image: dfEntertainment, alt: 'DF Entertainment', treatment: 'dark' },
  { image: gcba, alt: 'Buenos Aires Ciudad', treatment: 'dark' },
  { image: move, alt: 'Move Concerts', treatment: 'darker' },
  { image: rdp, alt: 'RdP', treatment: 'darker' },
  { image: buena, alt: 'Buena', treatment: 'darker' },
  { image: dalePlay, alt: 'Dale Play', treatment: 'inverted' },
  { image: enVivo, alt: 'En Vivo', treatment: 'inverted' },
];
