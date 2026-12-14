import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { getAssetImage } from '../utils/assetImages';
import { PageMeta } from '../components/PageMeta';
import { IconArrowRight } from '../components/Icons';
import './HeroLab.css';

const HEADLINE = 'I audit businesses and teach accounting.';
const PARAGRAPH = `Practising since ${siteConfig.practiceStartYear}: statutory audit, tax and GST work, and training at LK Education Academy.`;

const WIDTH_OPTIONS = [
  { id: '390', label: '390px (Phone)' },
  { id: '768', label: '768px (Tablet)' },
  { id: '1280', label: '1280px (Desktop)' },
];

function HeroButtons({ variant }) {
  return (
    <div className={`hl-actions hl-anim hl-anim--3 hl-actions--${variant}`}>
      <Link to="/contact" className="hl-btn-primary">
        Book a consultation
      </Link>
      <Link to="/academy" className="hl-link-academy">
        <span>See the Academy</span>
        <IconArrowRight width={16} height={16} />
      </Link>
    </div>
  );
}

function VariantToolbar({ id, title, subtitle, grade, onToggleGrade, hasPortrait }) {
  return (
    <div className="hl-variant-bar">
      <div className="hl-variant-bar__meta">
        <span className="hl-variant-bar__tag">Variant {id}</span>
        <h2 className="hl-variant-bar__title">{title}</h2>
        <p className="hl-variant-bar__sub">{subtitle}</p>
      </div>
      <button
        type="button"
        className="hl-grade-toggle"
        onClick={onToggleGrade}
        aria-pressed={grade === 'natural'}
      >
        Grade: {grade === 'green' ? 'green' : 'natural'}
        {hasPortrait && grade === 'natural' ? ' (portrait default)' : ''}
      </button>
    </div>
  );
}

export function HeroLab() {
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
    : 'Ganesh addressing students from the podium during an accounting training session';

  const defaultGrade = portraitSrc ? 'natural' : 'green';
  const [previewWidth, setPreviewWidth] = useState('1280');
  const [grades, setGrades] = useState({
    A: defaultGrade,
    B: defaultGrade,
    C: defaultGrade,
  });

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

  const toggleGrade = (key) => {
    setGrades((prev) => ({
      ...prev,
      [key]: prev[key] === 'green' ? 'natural' : 'green',
    }));
  };

  const frameClass = `hl-frame hl-frame--${previewWidth}`;

  return (
    <div className="hl-page">
      <PageMeta
        title="Hero Lab — Internal Design Review"
        description="Three Home hero alternatives for Ganesh."
        path="/hero-lab"
      />

      <header className="hl-controls-header">
        <div className="hl-controls-inner">
          <div>
            <h1 className="hl-controls-title">Home Hero Lab</h1>
            <p className="hl-controls-note">
              Temporary comparison route (noindex). Source photo:{' '}
              <code>
                {portraitSrc
                  ? 'hero-portrait.webp'
                  : 'hero-bootcamp-lecture-auditorium.webp (1440×756)'}
              </code>
            </p>
          </div>

          <div className="hl-width-switcher" role="group" aria-label="Preview width">
            {WIDTH_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`hl-width-btn${previewWidth === opt.id ? ' is-active' : ''}`}
                aria-pressed={previewWidth === opt.id}
                onClick={() => setPreviewWidth(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* VARIANT A: Editorial split */}
      <section className="hl-section" aria-label="Variant A: Editorial split">
        <VariantToolbar
          id="A"
          title="Editorial split"
          subtitle="1200px 6/6 split, 4:5 sharp frame overlapping bottom by 48px, 64px gold rule, outlined 2014."
          grade={grades.A}
          onToggleGrade={() => toggleGrade('A')}
          hasPortrait={Boolean(portraitSrc)}
        />

        <div className={frameClass}>
          <div className="hl-a-hero">
            <div className="hl-a-container">
              <div className="hl-a-text">
                <span className="hl-a-rule hl-anim hl-anim--1" aria-hidden="true" />
                <h2 className="hl-headline hl-a-headline hl-anim hl-anim--1">{HEADLINE}</h2>
                <p className="hl-para hl-anim hl-anim--2">{PARAGRAPH}</p>
                <HeroButtons variant="a" />
              </div>

              <div className="hl-a-visual">
                <div className="hl-a-year-wrap" aria-hidden="true">
                  <span className="hl-a-year-caption">Practising since</span>
                  <span className="hl-a-year">{siteConfig.practiceStartYear}</span>
                </div>

                <div
                  className={`hl-photo-grade hl-a-photo${
                    grades.A === 'natural' ? ' is-natural' : ''
                  }${portraitSrc ? ' is-portrait' : ''}`}
                >
                  <img
                    src={photoSrc}
                    srcSet={photoSrcSet}
                    sizes={
                      previewWidth === '390'
                        ? '390px'
                        : previewWidth === '768'
                          ? '768px'
                          : '(min-width: 1024px) 568px, 100vw'
                    }
                    width={1440}
                    height={756}
                    alt={photoAlt}
                    className="hl-photo-img hl-a-img"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="hl-next-band" aria-hidden="true">
            <span>Next section surface (shows 48px overlap on desktop)</span>
          </div>
        </div>
      </section>

      {/* VARIANT B: Full-bleed photo */}
      <section className="hl-section" aria-label="Variant B: Full-bleed photo">
        <VariantToolbar
          id="B"
          title="Full-bleed photo"
          subtitle="Full-bleed graded photo with solid 88% dark left scrim (560px) and 96px gold rule under headline."
          grade={grades.B}
          onToggleGrade={() => toggleGrade('B')}
          hasPortrait={Boolean(portraitSrc)}
        />

        <div className={frameClass}>
          <div className="hl-b-hero">
            <div
              className={`hl-photo-grade hl-b-media${
                grades.B === 'natural' ? ' is-natural' : ''
              }${portraitSrc ? ' is-portrait' : ''}`}
            >
              <img
                src={photoSrc}
                srcSet={photoSrcSet}
                sizes={previewWidth === '390' ? '390px' : '1280px'}
                width={1440}
                height={756}
                alt={photoAlt}
                className="hl-photo-img hl-b-img"
              />
            </div>

            <div className="hl-b-panel">
              <h2 className="hl-headline hl-b-headline hl-anim hl-anim--1">{HEADLINE}</h2>
              <span className="hl-b-rule hl-anim hl-anim--2" aria-hidden="true" />
              <p className="hl-para hl-anim hl-anim--2">{PARAGRAPH}</p>
              <HeroButtons variant="b" />
            </div>
          </div>
        </div>
      </section>

      {/* VARIANT C: Quiet statement */}
      <section className="hl-section" aria-label="Variant C: Quiet statement">
        <VariantToolbar
          id="C"
          title="Quiet statement"
          subtitle="Typographic 920px lead with gold 2014, followed directly by an edge-to-edge photo strip."
          grade={grades.C}
          onToggleGrade={() => toggleGrade('C')}
          hasPortrait={Boolean(portraitSrc)}
        />

        <div className={frameClass}>
          <div className="hl-c-hero">
            <div className="hl-c-container">
              <h2 className="hl-headline hl-c-headline hl-anim hl-anim--1">{HEADLINE}</h2>
              <p className="hl-para hl-c-para hl-anim hl-anim--2">{PARAGRAPH}</p>
              <div className="hl-c-year-row hl-anim hl-anim--2">
                <span className="hl-c-year-label">Practising since</span>
                <span className="hl-c-year">{siteConfig.practiceStartYear}</span>
              </div>
              <HeroButtons variant="c" />
            </div>
          </div>

          <div
            className={`hl-photo-grade hl-c-strip${
              grades.C === 'natural' ? ' is-natural' : ''
            }${portraitSrc ? ' is-portrait' : ''}`}
          >
            <img
              src={photoSrc}
              srcSet={photoSrcSet}
              sizes={previewWidth === '390' ? '390px' : '1280px'}
              width={1440}
              height={756}
              alt={photoAlt}
              className="hl-photo-img hl-c-img"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
