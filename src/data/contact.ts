/**
 * Contact section and placeholder form, verbatim from the mockup
 * (Ondra.dc.html). The email and phone come from CONTACT in site.ts.
 */
import { CTA_LABEL } from './nav';

export const CONTACT_SECTION = {
  kicker: 'Cotización',
  title: 'Contanos del evento y armamos el diseño de red.',
  text: 'Con la fecha, el lugar y la cantidad estimada de asistentes, preparamos una orden de magnitud inicial que incluye cómo se organizará la red, cuántos equipos se necesitarán en cada sector, qué conexiones harán falta y cuál será el costo del servicio. Te respondemos dentro de las 48 horas hábiles.',
  emailLabel: 'Escribinos',
  phoneLabel: 'Teléfono',
  baseLabel: 'Base',
  base: 'Buenos Aires, Argentina — cobertura nacional',
} as const;

export interface AforoOption {
  value: string;
  label: string;
}

export const CONTACT_FORM = {
  name: { label: 'Nombre y apellido', placeholder: 'Tu nombre' },
  email: { label: 'Email', placeholder: 'vos@productora.com' },
  phone: { label: 'Teléfono', placeholder: '+54 9 11 ...' },
  date: { label: 'Fecha del evento' },
  aforo: {
    label: 'Aforo estimado',
    /** Checked by default. */
    defaultValue: 'hasta-5k',
    options: [
      { value: 'hasta-5k', label: '< 5.000' },
      { value: '5-20k', label: '5–20 mil' },
      { value: '20-60k', label: '20–60 mil' },
      { value: '60k+', label: '60 mil +' },
    ] satisfies AforoOption[],
  },
  detail: {
    label: 'Qué necesitás cubrir',
    placeholder: 'WiFi público, ticketing y acreditación, TPV de barras, streaming, CCTV y monitoreo...',
  },
  submit: CTA_LABEL,
  /**
   * Shown on submit while the form is not connected:
   * "{before}{email link}{middle}{WhatsApp link}{after}".
   */
  unavailable: {
    before: 'El formulario todavía no está disponible. Escribinos a ',
    middle: ' o por ',
    whatsapp: 'WhatsApp',
    after: '.',
  },
} as const;
