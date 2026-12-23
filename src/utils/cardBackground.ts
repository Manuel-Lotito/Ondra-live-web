import { getImage } from 'astro:assets';
import specBg from '../assets/spec-bg.jpg';

let cached: Promise<string> | undefined;

/** CSS url() of the optimized texture behind every Card. Computed once per build. */
export function cardBackground(): Promise<string> {
  cached ??= getImage({ src: specBg, format: 'webp' }).then((image) => `url('${image.src}')`);
  return cached;
}
