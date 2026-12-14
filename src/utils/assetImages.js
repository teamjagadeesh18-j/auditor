// Automatically discovers any real photos placed in src/assets/images/
const discoveredImages = import.meta.glob(
  '../assets/images/*.webp',
  { eager: true, import: 'default' }
);

/**
 * Looks up an image in src/assets/images/ by basename (without extension),
 * e.g. getAssetImage('hero-portrait') matches src/assets/images/hero-portrait.jpg.
 */
export function getAssetImage(baseName) {
  if (!baseName) return '';
  const target = baseName.toLowerCase();
  for (const [path, url] of Object.entries(discoveredImages)) {
    const file = path.split('/').pop() || '';
    const stem = file.replace(/\.[^.]+$/, '').toLowerCase();
    if (stem === target || file.toLowerCase() === target) {
      return url;
    }
  }
  return '';
}

/**
 * Returns all discovered images whose filename starts with a prefix,
 * e.g. getAssetGallery('about-gallery-') or getAssetGallery('academy-gallery-').
 */
export function getAssetGallery(prefix) {
  const normalized = prefix.toLowerCase();
  return Object.entries(discoveredImages)
    .filter(([path]) => {
      const file = (path.split('/').pop() || '').toLowerCase();
      return file.startsWith(normalized) && !file.endsWith('-640.webp');
    })
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, url]) => {
      const file = path.split('/').pop() || '';
      const label = file
        .replace(/\.[^.]+$/, '')
        .replace(/^[-_a-z]+?(gallery[-_]?)/i, '')
        .replace(/[-_]+/g, ' ')
        .trim();
      return {
        src: url,
        alt: label ? `Practice photograph — ${label}` : 'Practice photograph',
      };
    });
}

