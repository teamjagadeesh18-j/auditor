/**
 * Illustration manifest for src/assets/illustrations/*.webp
 *
 * All illustration files are 1600x1600 WebP assets supplied in
 * src/assets/illustrations/. Vite discovers existing files at build/dev time
 * via import.meta.glob; missing files resolve to src: null so <SectionImage>
 * renders nothing and <SplitFeature> automatically expands its text layout.
 */

const illustrationModules = import.meta.glob('../assets/illustrations/*.{webp,jpg,jpeg,png}', {
  eager: true,
  import: 'default',
});

const ILLUSTRATION_SPECS = [
  {
    name: 'hero-practice',
    alt: 'Illustration of an audit office with a calm path leading to the entrance',
    subject: 'Independent audit practice building with a clear pathway leading to the entrance',
    pages: ['Home (Hero)'],
  },
  {
    name: 'home-process',
    alt: 'Illustration of a structured audit workflow from ledger review to signed report',
    subject: 'Step-by-step audit workflow moving from document review to a signed report',
    pages: ['Home (Process split)'],
  },
  {
    name: 'home-academy',
    alt: 'Illustration of an accounting classroom with students and an instructor at the board',
    subject: 'LK Education Academy classroom with instructor and learners at practical desks',
    pages: ['Home (Academy band)', 'LK Academy (Hero)'],
  },
  {
    name: 'about-office',
    alt: 'Illustration of a quiet auditor desk with ledgers, folders, and reference books',
    subject: 'Quiet auditor study desk with organised ledgers, reference volumes, and folders',
    pages: ['About (Story section)'],
  },
  {
    name: 'about-timeline',
    alt: 'Illustration of a steady path of milestones marking years of practice and teaching',
    subject: 'Architectural pathway of milestones representing practice growth since 2014',
    pages: ['About (Timeline section)'],
  },
  {
    name: 'services-audit',
    alt: 'Illustration of financial statements, balance ledgers, and verification checkmarks',
    subject: 'Statutory and tax audit working papers with verified balance schedules',
    pages: ['Services (Statutory & Tax Audit)'],
  },
  {
    name: 'services-gst',
    alt: 'Illustration of tax invoices, GST return filings, and matched reconciliation columns',
    subject: 'Monthly GST filings and matched invoice reconciliation tables',
    pages: ['Services (GST & Compliance)'],
  },
  {
    name: 'services-training',
    alt: 'Illustration of a company accounts team gathered around a practical workshop table',
    subject: 'Corporate finance staff seated in a hands-on accounting workshop',
    pages: ['Services (Staff Training & Advisory)'],
  },
  {
    name: 'academy-college',
    alt: 'Illustration of college and professional students working through accounting exercises',
    subject: 'Professional and college commerce students studying live voucher sets together',
    pages: ['LK Academy (College & professional students)'],
  },
  {
    name: 'academy-corporate',
    alt: 'Illustration of finance staff reviewing Tally workflows and compliance checklists together',
    subject: 'Company accounts team reviewing compliance checklists in an in-house session',
    pages: ['LK Academy (Company staff training)'],
  },
  {
    name: 'resources-library',
    alt: 'Illustration of neatly stacked audit checklists, schedules, and reference binders',
    subject: 'Organised shelf of audit schedules, document checklists, and reference guides',
    pages: ['Resources (Checklists & downloads intro)'],
  },
  {
    name: 'resources-check',
    alt: 'Illustration of a ten-point audit readiness checklist with clear verification marks',
    subject: 'Audit readiness self-check scorecard with completed review ticks',
    pages: ['Resources (Audit self-check teaser)'],
  },
  {
    name: 'contact-office',
    alt: 'Illustration of a welcoming practice office entrance ready for client consultations',
    subject: 'Welcoming audit practice office desk and consultation room',
    pages: ['Contact (Left column)'],
  },
  {
    name: 'insights-desk',
    alt: 'Illustration of a writing desk with notebooks, fountain pen, and tax reference notes',
    subject: 'Quiet writing desk with open notebooks and practice commentary papers',
    pages: ['Insights (Header right, desktop only)'],
  },
];

function resolveSrc(name) {
  for (const ext of ['webp', 'jpg', 'jpeg', 'png']) {
    const key = `../assets/illustrations/${name}.${ext}`;
    if (illustrationModules[key]) return illustrationModules[key];
  }
  return null;
}

export const ILLUSTRATIONS = Object.fromEntries(
  ILLUSTRATION_SPECS.map((spec) => {
    const src = resolveSrc(spec.name);
    return [
      spec.name,
      {
        name: spec.name,
        filename: `${spec.name}.webp`,
        src,
        alt: spec.alt,
        subject: spec.subject,
        pages: spec.pages,
        width: 1600,
        height: 1600,
        exists: Boolean(src),
      },
    ];
  })
);

export const ILLUSTRATION_LIST = Object.values(ILLUSTRATIONS);

/**
 * Look up a single illustration entry by manifest name.
 */
export function getIllustration(name) {
  if (!name) return null;
  return ILLUSTRATIONS[name] || null;
}

/**
 * True only when the WebP file exists in src/assets/illustrations/.
 */
export function hasIllustration(name) {
  return Boolean(getIllustration(name)?.src);
}

