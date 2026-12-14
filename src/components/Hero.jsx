import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { content } from '../data/content';
import { getAssetImage } from '../utils/assetImages';
import { HeroMarquee } from './HeroMarquee';
import { IconArrowRight } from './Icons';
import './Hero.css';

export function Hero() {
  const portraitSrc = getAssetImage('hero-portrait');
  const fallbackLarge = getAssetImage('hero-bootcamp-lecture-auditorium');
  const fallbackSmall = getAssetImage('hero-bootcamp-lecture-auditorium-640');

  const heroSrc = portraitSrc || fallbackLarge;
  const heroSrcSet =
    !portraitSrc && fallbackSmall && fallbackLarge
      ? `${fallbackSmall} 640w, ${fallbackLarge} 1440w`
      : undefined;
  const heroAlt = portraitSrc
    ? 'Ganesh, practising auditor and founder of LK Education Academy'
    : 'Ganesh speaking from the podium during a classroom session';
  const photoCaption = portraitSrc ? 'Ganesh' : 'Classroom session';

  const startYear = siteConfig.practiceStartYear;
  const email = siteConfig.contact.email.trim();
  const phone = siteConfig.contact.phone.trim();
  const phoneHref = siteConfig.contact.phoneHref.trim() || (phone ? `tel:${phone}` : '');
  const hasContactLine = Boolean(email || phone);

  const marqueeItems = Array.isArray(content.heroMarquee) ? content.heroMarquee : [];
  const hasMarquee = marqueeItems.length > 0;

  useEffect(() => {
    if (!heroSrc) return undefined;
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = heroSrc;
    document.head.appendChild(link);
    return () => link.remove();
  }, [heroSrc]);

  return (
    <div id="home-hero" className="home-hero-wrap">
      <section className="home-hero on-light" aria-labelledby="hero-headline">
        <div className="container home-hero__container">
          <div className="home-hero__grid">
            <div className="home-hero__text">
              {startYear ? (
                <span className="home-hero__year" aria-hidden="true">
                  {startYear}
                </span>
              ) : null}

              <h1 id="hero-headline" className="home-hero__headline hero-anim hero-anim--1">
                I audit businesses and teach accounting.
              </h1>

              <p className="home-hero__desc hero-anim hero-anim--2">
                Practising since {startYear}: statutory audit, tax and GST work, and training at LK
                Education Academy.
              </p>

              <div className="home-hero__actions hero-anim hero-anim--3">
                <Link to="/contact" className="home-hero__btn">
                  Book a consultation
                </Link>
                <Link to="/academy" className="home-hero__link">
                  <span>See the Academy</span>
                  <IconArrowRight width={16} height={16} />
                </Link>
              </div>

              {hasContactLine && (
                <p className="home-hero__contact hero-anim hero-anim--3">
                  {email && <a href={`mailto:${email}`}>{email}</a>}
                  {email && phone && <span aria-hidden="true"> · </span>}
                  {phone && <a href={phoneHref}>{phone}</a>}
                </p>
              )}
            </div>

            {heroSrc && (
              <div className="home-hero__media-col">
                <figure className="home-hero__figure">
                  <div className={`home-hero__media${portraitSrc ? ' is-portrait' : ''}`}>
                    <img
                      src={heroSrc}
                      srcSet={heroSrcSet}
                      sizes="(min-width: 1024px) 568px, 100vw"
                      width={1440}
                      height={756}
                      alt={heroAlt}
                      fetchPriority="high"
                      decoding="async"
                      className="home-hero__img"
                    />
                  </div>
                  <figcaption className="home-hero__caption">{photoCaption}</figcaption>
                </figure>
              </div>
            )}
          </div>
        </div>
      </section>

      {hasMarquee && (
        <div className="home-hero__marquee on-light">
          <HeroMarquee />
        </div>
      )}
    </div>
  );
}
