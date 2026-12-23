import type { ImageMetadata } from 'astro';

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
}
