import { getAssetImage } from '../utils/assetImages';

/**
 * Real-photo manifest replacing the old purple isometric illustrations.
 * Each mapped photo comes from src/assets/images/ and is used at most once
 * per page. Unmapped slots resolve to src: null so <SectionImage> renders
 * nothing and the section uses a clean typographic layout.
 */
const PHOTO_SLOTS = {
  'home-academy': {
    asset: 'hero-bootcamp-audience-hall',
    alt: 'Students seated in a lecture hall during an LK Education Academy session',
    width: 1280,
    height: 672,
  },
  'about-office': {
    asset: 'hero-bootcamp-speaker-session',
    alt: 'Ganesh speaking during an accounting and audit training session',
    width: 1280,
    height: 672,
  },
  'about-timeline': {
    asset: 'faculty-leadership-team',
    alt: 'Faculty and leadership team gathered together at an academy programme',
    width: 1280,
    height: 660,
  },
  'services-training': {
    asset: 'hero-bootcamp-interactive-seminar',
    alt: 'Participants engaged in a practical accounting and compliance workshop',
    width: 1280,
    height: 672,
  },
  'academy-college': {
    asset: 'hero-bootcamp-interactive-seminar',
    alt: 'Commerce students working through practical accounting exercises',
    width: 1280,
    height: 672,
  },
  'academy-corporate': {
    asset: 'hero-bootcamp-audience-hall',
    alt: 'Participants attending a structured accounts training programme',
    width: 1280,
    height: 672,
  },
  'resources-library': {
    asset: 'certificate-distribution',
    alt: 'Programme completion and training materials shared with learners',
    width: 1280,
    height: 682,
  },
};

export const ILLUSTRATIONS = Object.fromEntries(
  Object.entries(PHOTO_SLOTS).map(([name, spec]) => {
    const src = getAssetImage(spec.asset) || null;
    return [
      name,
      {
        name,
        src,
        alt: spec.alt,
        width: spec.width,
        height: spec.height,
        exists: Boolean(src),
      },
    ];
  })
);

export const ILLUSTRATION_LIST = Object.values(ILLUSTRATIONS);

export function getIllustration(name) {
  if (!name) return null;
  return ILLUSTRATIONS[name] || null;
}

export function hasIllustration(name) {
  return Boolean(getIllustration(name)?.src);
}
