import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { content } from '../data/content';
import { getAssetImage } from '../utils/assetImages';
import { PageMeta } from '../components/PageMeta';
import { HeroMarquee } from '../components/HeroMarquee';
import { IconArrowRight } from '../components/Icons';
import './HeroPreview.css';

const HEADLINE = 'I audit businesses and teach accounting.';
const PARAGRAPH = `Practising since ${siteConfig.practiceStartYear}: statutory audit, tax and GST work, and training at LK Education Academy.`;

const WIDTH_OPTIONS = [
  { id: '390', label: '390px' },
  { id: '768', label: '768px' },
  { id: '1440', label: '1440px' },
];

const NAV_LABELS = ['Home', 'About', 'Services', 'LK Academy', 'Resources', 'Insights'];

function PreviewHeader({ theme, widthMode }) {
  const isMobile = widthMode === '390' || widthMode === '768';
  return (
    <div className={`hp-header hp-header--${theme}`}>
      <div className="hp-header__inner">
        <div className="hp-header__brand">
          <span className="hp-header__mark" aria-hidden="true">
            G
          </span>
          <span className="hp-header__name">{content.brand.name}</span>
        </div>

        {!isMobile && (
          <nav className="hp-header__nav" aria-label="Preview navigation">
            {NAV_LABELS.map((label, idx) => (
              <span
                key={label}
                className={`hp-header__link${idx === 0 ? ' is-active' : ''}`}
              >
                {label}
              </span>
            ))}
          </nav>
        )}

        {isMobile ? (
          <span className="hp-header__menu-btn" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </span>
        ) : (
          <span className="hp-header__cta">Book a consultation</span>
        )}
      </div>
    </div>
  );
}

function HeroVersionBlock({
  variant,
  caption,
  previewWidth,
  photoSrc,
  photoSrcSet,
  photoAlt,
  photoCaption,
  hasPortrait,
}) {
  const isLight = variant === 'a';
  const startYear = siteConfig.practiceStartYear;
  const email = siteConfig.contact.email.trim();
  const phone = siteConfig.contact.phone.trim();
  const phoneHref = siteConfig.contact.phoneHref.trim() || (phone ? `tel:${phone}` : '');
  const hasContactLine = Boolean(email || phone);

  return (
    <section className="hp-section" aria-label={caption}>
      <div className="hp-label-bar">
        <p className="hp-label">{caption}</p>
      </div>

      <div className={`hp-frame hp-frame--${previewWidth}`}>
        <PreviewHeader theme={isLight ? 'light' : 'dark'} widthMode={previewWidth} />

        <div className={`hp-hero hp-hero--${variant}`}>
          <div className="hp-container">
            <div className="hp-grid">
              <div className="hp-text-col">
                {startYear ? (
                  <span className="hp-year-bg" aria-hidden="true">
                    {startYear}
                  </span>
                ) : null}

                <h2 className="hp-headline">{HEADLINE}</h2>
                <p className="hp-para">{PARAGRAPH}</p>

                <div className="hp-actions">
                  <Link to="/contact" className="hp-btn-primary">
                    Book a consultation
                  </Link>
                  <Link to="/academy" className="hp-link-academy">
                    <span>See the Academy</span>
                    <IconArrowRight width={16} height={16} />
                  </Link>
                </div>

                {hasContactLine && (
                  <p className="hp-contact-line">
                    {email && <a href={`mailto:${email}`}>{email}</a>}
                    {email && phone && <span aria-hidden="true"> · </span>}
                    {phone && <a href={phoneHref}>{phone}</a>}
                  </p>
                )}
              </div>

              <div className="hp-media-col">
                <figure className={`hp-figure hp-figure--${variant}`}>
                  <div className={`hp-photo-frame${hasPortrait ? ' is-portrait' : ''}`}>
                    <img
                      src={photoSrc}
                      srcSet={photoSrcSet}
                      sizes={
                        previewWidth === '390'
                          ? '100vw'
                          : previewWidth === '768'
                            ? '100vw'
                            : '(min-width: 1024px) 568px, 100vw'
                      }
                      width={1440}
                      height={756}
                      alt={photoAlt}
                      className="hp-photo"
                    />
                  </div>
                  <figcaption className="hp-caption">{photoCaption}</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>

        <div className={isLight ? 'hp-marquee-light' : 'hp-marquee-dark'}>
          <HeroMarquee />
        </div>
      </div>
    </section>
  );
}

export function HeroPreview() {
  const portraitSrc = getAssetImage('hero-portrait');
  const auditoriumSrc = getAssetImage('hero-bootcamp-lecture-auditorium');
  const auditoriumSmall = getAssetImage('hero-bootcamp-lecture-auditorium-640');

  const photoSrc = portraitSrc || auditoriumSrc;
  const photoSrcSet =
    !portraitSrc && auditoriumSmall && auditoriumSrc
      ? `${auditoriumSmall} 640w, ${auditoriumSrc} 1440w`
      : undefined;
  const photoAlt = portraitSrc
    ? 'Ganesh, practising auditor and founder of LK Education Academy'
    : 'Ganesh speaking from the podium during a classroom session';
  const photoCaption = portraitSrc ? 'Ganesh' : 'Classroom session';

  const [previewWidth, setPreviewWidth] = useState('390');

  useEffect(() => {
    let meta = document.head.querySelector('meta[name="robots"]');
    const existed = Boolean(meta);
    const prevContent = meta ? meta.getAttribute('content') : '';

    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'robots');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'noindex, nofollow');

    return () => {
      if (!existed) {
        meta.remove();
      } else if (prevContent) {
        meta.setAttribute('content', prevContent);
      }
    };
  }, []);

  return (
    <div className="hp-page">
      <PageMeta
        title="Hero Preview — Design Comparison"
        description="Preview of Version A (Light Editorial) and Version B (Dark with Light Photo Panel)."
        path="/hero-preview"
      />

      <div className="hp-controls">
        <div className="hp-controls__inner">
          <div>
            <h1 className="hp-controls__title">Home Hero Preview</h1>
            <p className="hp-controls__note">
              Unlinked preview (noindex). Photo:{' '}
              <code>
                {portraitSrc
                  ? 'hero-portrait.webp'
                  : 'hero-bootcamp-lecture-auditorium.webp (1440×756)'}
              </code>
            </p>
          </div>

          <div className="hp-width-group" role="group" aria-label="Preview width">
            {WIDTH_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`hp-width-btn${previewWidth === opt.id ? ' is-active' : ''}`}
                aria-pressed={previewWidth === opt.id}
                onClick={() => setPreviewWidth(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <HeroVersionBlock
        variant="a"
        caption="Version A — Light Editorial (recommended)"
        previewWidth={previewWidth}
        photoSrc={photoSrc}
        photoSrcSet={photoSrcSet}
        photoAlt={photoAlt}
        photoCaption={photoCaption}
        hasPortrait={Boolean(portraitSrc)}
      />

      <HeroVersionBlock
        variant="b"
        caption="Version B — Dark with Light Photo Panel"
        previewWidth={previewWidth}
        photoSrc={photoSrc}
        photoSrcSet={photoSrcSet}
        photoAlt={photoAlt}
        photoCaption={photoCaption}
        hasPortrait={Boolean(portraitSrc)}
      />
    </div>
  );
}
