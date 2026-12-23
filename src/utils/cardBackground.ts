import { getImage } from 'astro:assets';
import specBg from '../assets/spec-bg.jpg';

/** CSS url() of the optimized texture behind process and case cards. */
export async function cardBackground(): Promise<string> {
  const image = await getImage({ src: specBg, format: 'webp' });
  return `url('${image.src}')`;
}
