import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { content } from '../data/content';
import { getAssetImage } from '../utils/assetImages';
import { Button } from './Button';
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
    : 'Ganesh addressing students from the podium during an accounting training session';

  const replyLine =
    siteConfig.contact.replyTimeNote.trim() ||
    'Write to me with your situation and I will tell you plainly how I can help.';
  const email = siteConfig.contact.email.trim();
  const phone = siteConfig.contact.phone.trim();
  const phoneHref = siteConfig.contact.phoneHref.trim() || (phone ? `tel:${phone}` : '');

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
    <>
      <section
        id="home-hero"
        className="home-hero section-dark on-dark"
        aria-labelledby="home-hero-headline"
      >
        <div className="home-hero__grid">
          <div className="home-hero__left hero-enter">
            <h1 id="home-hero-headline" className="home-hero__headline">
              I audit businesses and teach accounting.
            </h1>

            <p className="home-hero__desc">
              Practising since {siteConfig.practiceStartYear}: statutory audit, tax and GST work,
              and training at {content.brand.academyName}.
            </p>

            <div className="home-hero__actions">
              <Button to="/contact" variant="primary" className="home-hero__btn">
                Book a consultation
              </Button>
              <Link to="/academy" className="home-hero__link">
                <span>See the Academy</span>
                <IconArrowRight width={18} height={18} className="home-hero__link-arrow" />
              </Link>
            </div>

            <div className="home-hero__sublines">
              <p className="home-hero__subline">{replyLine}</p>
              {(email || phone) && (
                <p className="home-hero__subline home-hero__direct">
                  {email && <a href={`mailto:${email}`}>{email}</a>}
                  {email && phone && <span aria-hidden="true"> · </span>}
                  {phone && <a href={phoneHref}>{phone}</a>}
                </p>
              )}
            </div>
          </div>

          {heroSrc && (
            <div className="home-hero__media">
              <img
                src={heroSrc}
                srcSet={heroSrcSet}
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 100vw, 480px"
                alt={heroAlt}
                width={1440}
                height={756}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="home-hero__img"
              />
            </div>
          )}
        </div>
      </section>

      {hasMarquee && <HeroMarquee items={marqueeItems} />}
    </>
  );
}
