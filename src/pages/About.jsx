import { content } from '../data/content';
import { siteConfig } from '../data/siteConfig';
import { hasIllustration } from '../data/illustrations';
import { getAssetGallery, getAssetImage } from '../utils/assetImages';
import { Button } from '../components/Button';
import { ImageSlot } from '../components/ImageSlot';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { SectionImage } from '../components/SectionImage';
import './About.css';

export function About() {
  const { about } = content;
  const portraitSrc = getAssetImage('about-portrait');
  const hasOfficeArt = !portraitSrc && hasIllustration('about-office');
  const hasTimelineArt = hasIllustration('about-timeline');
  const galleryPhotos = getAssetGallery('about-gallery-');

  const { qualification, membership, location } = siteConfig.credentials;
  const credentialRows = [
    { label: 'Practising since', value: String(siteConfig.practiceStartYear) },
    { label: 'Experience', value: `${siteConfig.yearsDisplay} years in audit & compliance` },
    ...(qualification ? [{ label: 'Qualification', value: qualification }] : []),
    ...(membership ? [{ label: 'Membership', value: membership }] : []),
    ...(location ? [{ label: 'Location', value: location }] : []),
    { label: 'Education initiative', value: 'Founder, LK Education Academy' },
  ];

  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Ganesh',
      jobTitle: 'Practising Auditor & Founder, LK Education Academy',
      sameAs: [siteConfig.social.linkedin, siteConfig.social.instagram].filter(Boolean),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl ? `${baseUrl}/` : '/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'About',
          item: baseUrl ? `${baseUrl}/about` : '/about',
        },
      ],
    },
  ];

  return (
    <div className="about-page">
      <PageMeta
        title="About Ganesh"
        description="Ganesh has practised in statutory audit, tax reviews, and GST compliance since 2014, and founded LK Education Academy for students and company finance teams."
        path="/about"
        jsonLd={schemas}
      />

      {/* 1. PORTRAIT & STORY (DARK) */}
      <section className="section-pad section-dark on-dark about-intro" aria-labelledby="about-heading">
        <div
          className={`container grid-12 about-intro__grid ${
            hasOfficeArt ? 'about-intro__grid--art-left' : ''
          }`}
        >
          <div className="about-intro__left hero-enter">
            <span className="hero-label">About Ganesh</span>
            <h1 id="about-heading" className="h1-title">
              Practising in audit and compliance since {siteConfig.practiceStartYear}
            </h1>

            <div className="about-intro__story">
              {about.story.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="about-intro__actions">
              <Button to="/contact" variant="primary">
                Book a consultation
              </Button>
              <Button to="/services" variant="secondary">
                Explore services
              </Button>
            </div>
          </div>

          <div className="about-intro__right hero-enter hero-enter--d1">
            {portraitSrc ? (
              <ImageSlot
                src={portraitSrc}
                alt="Ganesh in his office"
                ratio="4 / 5"
                className="about-intro__photo"
              />
            ) : hasOfficeArt ? (
              <SectionImage name="about-office" bleed="left" eager />
            ) : null}

            <dl className="about-facts-card" aria-label="Practice credentials and standing">
              {credentialRows.map((row) => (
                <div key={row.label} className="about-facts-card__row">
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 2. WORKING PRINCIPLES (LIGHT, plain hairline columns) */}
      <section
        className="section-pad section-light on-light about-principles"
        aria-labelledby="principles-heading"
      >
        <div className="container">
          <Reveal>
            <span className="section-label">Working principles</span>
            <h2 id="principles-heading" className="h2-title">
              Three habits across practice and classroom
            </h2>
          </Reveal>

          <div className="principles-plain">
            {about.principles.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06} className="principles-plain__col">
                <h3 className="principles-plain__title">{item.title}</h3>
                <p className="principles-plain__detail">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TIMELINE (DARK) */}
      {about.timeline.length > 0 && (
        <section className="section-pad section-dark on-dark about-timeline" aria-labelledby="timeline-heading">
          <div
            className={`container ${
              hasTimelineArt ? 'about-timeline__split' : 'grid-12'
            }`}
          >
            <div className={hasTimelineArt ? 'about-timeline__content' : 'about-timeline__left'}>
              <Reveal>
                <span className="section-label">Timeline</span>
                <h2 id="timeline-heading" className="h2-title">
                  Practice &amp; Academy milestones
                </h2>
              </Reveal>

              {hasTimelineArt && (
                <ol className="milestone-list about-timeline__list-inline">
                  {about.timeline.map((m, idx) => (
                    <Reveal key={m.year} as="li" delay={idx * 0.06} className="milestone-row">
                      <span className="milestone-row__year">{m.year}</span>
                      <div>
                        <h3 className="milestone-row__title">{m.title}</h3>
                        <p className="milestone-row__detail">{m.detail}</p>
                      </div>
                    </Reveal>
                  ))}
                </ol>
              )}
            </div>

            {hasTimelineArt ? (
              <div className="about-timeline__media">
                <SectionImage name="about-timeline" bleed="right" />
              </div>
            ) : (
              <div className="about-timeline__right">
                <ol className="milestone-list">
                  {about.timeline.map((m, idx) => (
                    <Reveal key={m.year} as="li" delay={idx * 0.06} className="milestone-row">
                      <span className="milestone-row__year">{m.year}</span>
                      <div>
                        <h3 className="milestone-row__title">{m.title}</h3>
                        <p className="milestone-row__detail">{m.detail}</p>
                      </div>
                    </Reveal>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. PHOTO GALLERY STRIP (rendered automatically if about-gallery-* files exist) */}
      {galleryPhotos.length > 0 && (
        <section className="section-pad bg-off-white about-gallery" aria-label="Office and practice photos">
          <div className="container">
            <div className="about-gallery__grid">
              {galleryPhotos.map((photo, idx) => (
                <Reveal key={photo.src} delay={idx * 0.06}>
                  <ImageSlot src={photo.src} alt={photo.alt} ratio="3 / 2" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. HOW I WORK WITH CLIENTS (LIGHT, plain hairline columns) */}
      <section
        className="section-pad section-light on-light about-working"
        aria-labelledby="how-clients-heading"
      >
        <div className="container">
          <Reveal>
            <span className="section-label">Client standards</span>
            <h2 id="how-clients-heading" className="h2-title">
              How I work with clients
            </h2>
          </Reveal>

          <div className="about-working__grid">
            {about.howIWorkWithClients.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06} className="about-working__item">
                <h3 className="h3-title">{item.title}</h3>
                <p className="about-working__detail">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA BAND (LIGHT soft before Dark Footer) */}
      <section className="section-pad section-light section-light--soft on-light about-cta" aria-labelledby="about-cta-heading">
        <Reveal className="container about-cta__inner">
          <div>
            <h2 id="about-cta-heading" className="h2-title">
              Speak directly with Ganesh
            </h2>
            <p className="about-cta__sub">
              Schedule a conversation about your company’s audit requirements or LK Education
              Academy training.
            </p>
          </div>
          <div className="about-cta__actions">
            <Button to="/contact" variant="primary">
              Book a consultation
            </Button>
            <Button to="/academy" variant="secondary">
              Explore LK Academy
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
