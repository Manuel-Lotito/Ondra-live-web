import type { ImageMetadata } from 'astro';
import type { IconName } from '../icons/names';

/** Kicker, title and optional intro that open a content section. */
export interface SectionText {
  kicker: string;
  title: string;
  intro?: string;
}

/** Row or card with a visible number, a title and a text. */
export interface NumberedItem {
  num: string;
  title: string;
  text: string;
}

export interface HeroContent {
  image: ImageMetadata;
  imageAlt: string;
  kicker: string;
  title: string;
  text: string;
  secondary: { href: string; label: string };
  pie: string;
  /** Prefilled message of the hero's WhatsApp button. */
  whatsappMessage: string;
}

export interface Poster {
  image: ImageMetadata;
  alt: string;
}

/** Specs accordion item. */
export interface Spec {
  title: string;
  text: string;
}

/** Process card: a numbered step with its timing. */
export interface Step extends NumberedItem {
  timing: string;
}

/** Card with an icon over a textured band, a title and a text (CCTV page). */
export interface FeatureCard {
  icon: IconName;
  title: string;
  text: string;
}

/** Case study card. */
export interface Case {
  type: string;
  name: string;
  text: string;
}

/** Client logo. `treatment` picks the mockup's grayscale filter for that logo. */
export interface ClientLogo {
  image: ImageMetadata;
  alt: string;
  treatment: 'dark' | 'darker' | 'inverted';
}

/** Bullet inside a FAQ answer: a title and an optional text below it. */
export interface FaqBullet {
  title: string;
  text?: string;
}

export interface FaqItem {
  question: string;
  paragraphs: readonly string[];
  bullets?: readonly FaqBullet[];
}

/** Card of another Ondra business unit, linking to its external site. */
export interface BusinessUnit {
  icon: IconName;
  /** Small uppercase label above the title. */
  name: string;
  title: string;
  text: string;
  link: { href: string; label: string };
}
