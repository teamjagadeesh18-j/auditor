import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { getAssetImage } from '../utils/assetImages';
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
    <section id="home-hero" className="home-hero on-light" aria-labelledby="hero-headline">
      <div className="container home-hero__inner">
        <div className="home-hero__copy">
          <h1 id="hero-headline" className="home-hero__headline hero-anim hero-anim--1">
            I audit businesses and <span className="home-hero__accent">teach accounting</span>.
          </h1>

          <p className="home-hero__desc hero-anim hero-anim--2">
            Practising since {siteConfig.practiceStartYear}: statutory audit, tax and GST work, and
            training at LK Education Academy.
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
        </div>
      </div>

      {heroSrc && (
        <div className="home-hero__block-wrap">
          <div className="home-hero__block">
            <div className={`home-hero__media${portraitSrc ? ' is-portrait' : ''}`}>
              <img
                src={heroSrc}
                srcSet={heroSrcSet}
                sizes="(min-width: 1200px) 1168px, calc(100vw - 80px)"
                width={1440}
                height={756}
                alt={heroAlt}
                fetchPriority="high"
                decoding="async"
                className="home-hero__img"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
