// Project captures are .webp files of 1440×900 in public/. `npm run images`
// (scripts/image-variants.mjs) writes the narrower copies listed here.
export const CAPTURE_WIDTH = 1440;
export const CAPTURE_HEIGHT = 900;
const NARROWER = [720, 1080];

/** `srcset` of a project capture; undefined for a file with no narrower copies. */
export function captureSrcSet(src?: string): string | undefined {
  if (!src?.endsWith('.webp')) return undefined;
  return [
    ...NARROWER.map(width => `${src.replace(/\.webp$/, `-${width}.webp`)} ${width}w`),
    `${src} ${CAPTURE_WIDTH}w`,
  ].join(', ');
}
