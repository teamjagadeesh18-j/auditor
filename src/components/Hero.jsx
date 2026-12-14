import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';
import { content } from '../data/content';
import { getIllustration } from '../data/illustrations';
import { getAssetImage } from '../utils/assetImages';
import { Button } from './Button';
import { ImageSlot } from './ImageSlot';
import { SectionImage } from './SectionImage';
import { HeroMarquee } from './HeroMarquee';
import './Hero.css';

const PILLARS = [
  {
    num: '01',
    title: 'Audit & Assurance',
    detail: 'Statutory, tax, and internal control reviews for businesses.',
  },
  {
    num: '02',
    title: 'GST & Ongoing Compliance',
    detail: 'Monthly return reconciliations, annual filings, and notice replies.',
  },
  {
    num: '03',
    title: 'LK Education Academy',
    detail: 'Practical training for professional students, college learners, and company staff.',
  },
];

export function Hero() {
  const portraitSrc = getAssetImage('hero-portrait');
  const practiceIllus = getIllustration('hero-practice');
  const preloadSrc = portraitSrc || practiceIllus?.src || '';
  const marqueeItems = Array.isArray(content.heroMarquee) ? content.heroMarquee : [];
  const hasMarquee = marqueeItems.length > 0;

  const { qualification, membership, location } = siteConfig.credentials;
  const credentialItems = [qualification, membership, location].filter(
    (item) => Boolean(item && item.trim())
  );

  // Preload the active hero visual (photo or illustration) when present
  useEffect(() => {
    if (!preloadSrc) return undefined;
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = preloadSrc;
    document.head.appendChild(link);
    return () => link.remove();
  }, [preloadSrc]);

  return (
    <section className="home-hero section-dark" aria-labelledby="home-hero-headline">
      <div
        className={`container grid-12 home-hero__grid ${
          hasMarquee ? 'home-hero__grid--with-marquee' : ''
        }`}
      >
        <div className="home-hero__left">
          <div className="hero-enter">
            <span className="hero-label">Independent Practice &amp; Academy</span>
            <h1 id="home-hero-headline" className="h1-title home-hero__headline">
              Audit and tax work you can rely on{' '}
              <span className="accent-word">since {siteConfig.practiceStartYear}</span>
            </h1>
          </div>

          <p className="home-hero__desc hero-enter hero-enter--d1">
            I work with business owners and finance teams on statutory audits, tax reviews, and GST
            filings. I also run LK Education Academy for accounting students and company staff.
          </p>

          <div className="home-hero__actions hero-enter hero-enter--d2">
            <Button to="/contact" variant="primary">
              Book a consultation
            </Button>
            <Button to="/academy" variant="secondary">
              Explore the Academy
            </Button>
          </div>
        </div>

        <div className="home-hero__right hero-enter hero-enter--d1">
          {portraitSrc ? (
            <ImageSlot
              src={portraitSrc}
              alt="Ganesh, practising auditor and founder of LK Education Academy"
              ratio="4 / 5"
              className="home-hero__photo"
            />
          ) : practiceIllus?.src ? (
            <SectionImage name="hero-practice" bleed="right" eager />
          ) : (
            <div className="home-hero__editorial">
              <div className="home-hero__since">
                <p className="home-hero__since-label">Practising since</p>
                <p className="home-hero__since-year">{siteConfig.practiceStartYear}</p>
              </div>
              <ol className="home-hero__pillars">
                {PILLARS.map((item) => (
                  <li key={item.num} className="home-hero__pillar">
                    <h2 className="home-hero__pillar-title">{item.title}</h2>
                    <p className="home-hero__pillar-detail">{item.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>

      {hasMarquee && <HeroMarquee items={marqueeItems} />}

      {credentialItems.length > 0 && (
        <div className="home-hero__credentials" aria-label="Practice credentials">
          <div className="container">
            <ul className="credentials-row">
              {credentialItems.map((item) => (
                <li key={item} className="credentials-row__item">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
