import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { content } from '../data/content';
import { siteConfig } from '../data/siteConfig';
import { articles } from '../data/articles';
import { useInView } from '../hooks/useInView';
import { ArticleCard } from '../components/ArticleCard';
import { Button } from '../components/Button';
import { Hero } from '../components/Hero';
import { PageMeta } from '../components/PageMeta';
import { PhotoMarquee } from '../components/PhotoMarquee';
import { Reveal } from '../components/Reveal';
import { SplitFeature } from '../components/SplitFeature';
import {
  IconArrowRight,
  IconChevronLeft,
  IconChevronRight,
  IconMail,
  IconPhone,
} from '../components/Icons';
import './Home.css';

function parseCountString(raw) {
  const match = String(raw).match(/^([^0-9]*)([0-9,]+)(.*)$/);
  if (!match) return null;
  const numeric = Number(match[2].replace(/,/g, ''));
  if (Number.isNaN(numeric)) return null;
  return {
    prefix: match[1] || '',
    target: numeric,
    suffix: match[3] || '',
    useCommas: match[2].includes(','),
  };
}

function CountStat({ item, start }) {
  const parsed = useMemo(() => parseCountString(item.value), [item.value]);
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!start || !parsed) return undefined;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) return undefined;

    let raf = 0;
    const t0 = performance.now();
    const duration = 900;

    const step = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(parsed.target * eased));
      if (p < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, parsed]);

  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let display = item.value;
  if (parsed && !item.noCountUp) {
    const current = !start ? 0 : reduced ? parsed.target : val;
    const formatted = parsed.useCommas ? current.toLocaleString('en-IN') : String(current);
    display = `${parsed.prefix}${formatted}${parsed.suffix}`;
  }

  return (
    <div className="stat-item">
      <p className="stat-item__num">{display}</p>
      <p className="stat-item__label">{item.label}</p>
      <p className="stat-item__caption">{item.caption}</p>
    </div>
  );
}

export function Home() {
  const [openFaq, setOpenFaq] = useState(0);

  const clientQuotes = siteConfig.testimonials.clients;
  const studentQuotes = siteConfig.testimonials.students;
  const hasClients = clientQuotes.length > 0;
  const hasStudents = studentQuotes.length > 0;
  const hasAnyQuotes = hasClients || hasStudents;

  const [quoteGroup, setQuoteGroup] = useState(hasClients ? 'clients' : 'students');
  const [quoteIndex, setQuoteIndex] = useState(0);

  const activeQuotes = quoteGroup === 'clients' ? clientQuotes : studentQuotes;
  const safeQuote = activeQuotes[quoteIndex % Math.max(1, activeQuotes.length)];

  const { ref: statsRef, isVisible: statsVisible } = useInView({ threshold: 0.2 });

  const verifiedNumbers = [
    {
      value: String(siteConfig.practiceStartYear),
      label: 'Practising since',
      caption: 'Independent audit & compliance',
      noCountUp: true,
    },
    {
      value: siteConfig.yearsDisplay,
      label: 'Years in practice',
      caption: 'Statutory, tax & internal reviews',
    },
    ...(siteConfig.stats.auditsCompleted
      ? [
          {
            value: siteConfig.stats.auditsCompleted,
            label: 'Audits completed',
            caption: 'Businesses & institutions',
          },
        ]
      : []),
    ...(siteConfig.stats.studentsAndStaff
      ? [
          {
            value: siteConfig.stats.studentsAndStaff,
            label: 'Students & staff trained',
            caption: 'LK Education Academy',
          },
        ]
      : []),
    ...(siteConfig.stats.corporateTeams
      ? [
          {
            value: siteConfig.stats.corporateTeams,
            label: 'Corporate teams trained',
            caption: 'In-house accounts workshops',
          },
        ]
      : []),
  ];

  const latestArticles = useMemo(
    () => [...articles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3),
    []
  );

  const sameAs = [siteConfig.social.linkedin, siteConfig.social.instagram].filter(Boolean);

  const homeJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Ganesh — Audit & Advisory Practice',
      founder: {
        '@type': 'Person',
        name: 'Ganesh',
        jobTitle: 'Practising Auditor & Founder, LK Education Academy',
      },
      foundingDate: String(siteConfig.practiceStartYear),
      areaServed: siteConfig.credentials.location,
      telephone: siteConfig.contact.phone,
      email: siteConfig.contact.email,
      url: siteConfig.siteUrl,
      sameAs,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Ganesh',
      jobTitle: 'Practising Auditor',
      worksFor: {
        '@type': 'Organization',
        name: 'LK Education Academy',
      },
      sameAs,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: content.homeFaq.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    },
  ];

  const { email, phone, phoneHref, whatsappNumber } = siteConfig.contact;

  return (
    <div className="home-page">
      <PageMeta
        title="Ganesh — Audit, Tax Compliance & LK Education Academy"
        description="Audit and tax work you can rely on since 2014, alongside practical accounting training for students and company finance teams at LK Education Academy."
        path="/"
        jsonLd={homeJsonLd}
      />

      {/* 1. HERO + CONDITIONAL CREDENTIALS STRIP */}
      <Hero />

      {/* 2. WHO I AUDIT FOR (DARK) */}
      <section className="section-pad section-dark home-who" aria-labelledby="home-who-heading">
        <div className="container grid-12 home-who__grid">
          <Reveal className="home-who__left">
            <span className="section-label">Clients and learners</span>
            <h2 id="home-who-heading" className="h2-title">
              Who I audit for
            </h2>
            <p className="home-who__sub">
              Tidy working papers for business owners, and practical ledger discipline for the
              people keeping their books.
            </p>
          </Reveal>

          <div className="home-who__right">
            <ul className="who-list">
              {content.whoIWorkWith.map((item, idx) => (
                <Reveal key={item.title} as="li" delay={idx * 0.06} className="who-list__item">
                  <h3 className="who-list__title">{item.title}</h3>
                  <p className="who-list__detail">{item.detail}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2B. PHOTO MARQUEE (LIGHT - Parchment) */}
      <PhotoMarquee data={content.photoMarquee} />

      {/* 3. SERVICES OVERVIEW (DARK) */}
      <section
        className="section-pad section-dark home-services"
        aria-labelledby="home-services-heading"
      >
        <div className="container">
          <Reveal className="home-services__head">
            <div>
              <span className="section-label">Services</span>
              <h2 id="home-services-heading" className="h2-title">
                Audit, tax compliance, and advisory
              </h2>
            </div>
            <Button to="/services" variant="primary">
              All six services
            </Button>
          </Reveal>

          <div className="home-services__grid">
            {content.servicesOverview.map((card, idx) => (
              <Reveal
                key={card.id}
                delay={idx * 0.06}
                className={`service-card-dark service-card-dark--${card.tone || 'gold'}`}
              >
                <div>
                  <span className="service-card-dark__meta">{card.meta}</span>
                  <h3 className="service-card-dark__title">{card.title}</h3>
                  <p className="service-card-dark__desc">{card.description}</p>
                </div>
                <div className="service-card-dark__foot">
                  <Link to={`/services#${card.id}`} className="link-underline">
                    <span>Read scope</span>
                    <span className="arrow-nudge">
                      <IconArrowRight width={16} height={16} />
                    </span>
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. NUMBERS (Rendered ONLY when at least 4 verified items exist) */}
      {verifiedNumbers.length >= 4 && (
        <section ref={statsRef} className="section-pad section-light home-numbers" aria-label="Practice figures">
          <div className="container">
            <div className="stats-grid">
              {verifiedNumbers.map((item, idx) => (
                <Reveal key={item.label} delay={idx * 0.06}>
                  <CountStat item={item} start={statsVisible} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. WHAT HAPPENS IN THE FIRST WEEK (LIGHT SplitFeature with home-process, image left) */}
      <SplitFeature
        id="home-process"
        image="home-process"
        side="left"
        bg="light"
        eyebrow="Process"
        title="What happens in the first week"
        intro="Every audit and compliance engagement follows three clear steps so your accounts team knows what is needed."
        items={[
          {
            text: 'I review your scope and send a written checklist of ledgers and vouchers.',
          },
          {
            text: 'We check bank reconciliations, tax filings, and supporting records line by line.',
          },
          {
            text: 'I walk your team through the findings, sign off, and set next-year closing habits.',
          },
        ]}
        button={{ label: 'Book a consultation', to: '/contact' }}
      />

      {/* 6. SELECTED ENGAGEMENTS (Rendered ONLY if content.selectedEngagements has entries) */}
      {content.selectedEngagements.length > 0 && (
        <section className="section-pad section-light home-cases" aria-labelledby="home-cases-heading">
          <div className="container">
            <Reveal>
              <span className="section-label">Selected work</span>
              <h2 id="home-cases-heading" className="h2-title">
                Anonymised engagements
              </h2>
            </Reveal>

            <div className="cases-grid">
              {content.selectedEngagements.map((item, idx) => (
                <Reveal key={idx} delay={idx * 0.06} className="case-card">
                  {item.sector && <p className="case-card__sector">{item.sector}</p>}
                  <dl className="case-card__dl">
                    <div>
                      <dt>Situation</dt>
                      <dd>{item.situation}</dd>
                    </div>
                    <div>
                      <dt>What I did</dt>
                      <dd>{item.action}</dd>
                    </div>
                    <div>
                      <dt>Outcome</dt>
                      <dd>{item.outcome}</dd>
                    </div>
                  </dl>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. ACADEMY BAND (DARK with Copper accents) */}
      <section className="section-pad section-dark home-academy" aria-labelledby="home-academy-heading">
        <div className="container grid-12 home-academy__grid">
          <Reveal className="home-academy__left">
            <span className="section-label section-label--copper">LK Education Academy</span>
            <h2 id="home-academy-heading" className="h2-title">
              Practical accounting training under the same roof
            </h2>
            <p className="home-academy__intro">
              I started the academy to connect classroom accounting theory with real vouchers, Tally
              workflows, GST matching, and audit working papers.
            </p>

            {siteConfig.academyBatch.nextBatchDate && (
              <p className="home-academy__batch">
                Next batch: <strong>{siteConfig.academyBatch.nextBatchDate}</strong>
              </p>
            )}

            <div className="home-academy__actions">
              <Button to="/academy#academy-enquiry" variant="copper">
                Enquire about a batch
              </Button>
              <Button to="/academy" variant="secondary">
                Explore the Academy
              </Button>
            </div>
          </Reveal>

          <div className="home-academy__right">
            <ol className="academy-audiences">
              {content.academy.tracks.map((track, idx) => (
                <Reveal
                  key={track.id}
                  as="li"
                  delay={idx * 0.06}
                  className="academy-audience-card"
                >
                  <div className="academy-audience-card__top">
                    <h3 className="academy-audience-card__title">{track.title}</h3>
                    <span className="academy-audience-card__mode">{track.mode}</span>
                  </div>
                  <p className="academy-audience-card__who">{track.whoFor}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS (Rendered ONLY when entries exist) */}
      {hasAnyQuotes && safeQuote && (
        <section
          className="section-pad bg-off-white home-quotes"
          aria-labelledby="home-quotes-heading"
        >
          <div className="container">
            <div className="home-quotes__head">
              <div>
                <span className="section-label">Feedback</span>
                <h2 id="home-quotes-heading" className="h2-title">
                  In their words
                </h2>
              </div>

              {hasClients && hasStudents && (
                <div className="quote-tabs" role="tablist" aria-label="Testimonial groups">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={quoteGroup === 'clients'}
                    className={`quote-tab ${quoteGroup === 'clients' ? 'is-active' : ''}`}
                    onClick={() => {
                      setQuoteGroup('clients');
                      setQuoteIndex(0);
                    }}
                  >
                    Clients
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={quoteGroup === 'students'}
                    className={`quote-tab ${quoteGroup === 'students' ? 'is-active' : ''}`}
                    onClick={() => {
                      setQuoteGroup('students');
                      setQuoteIndex(0);
                    }}
                  >
                    Students
                  </button>
                </div>
              )}
            </div>

            <div className="quote-stage">
              <blockquote className="quote-stage__text">“{safeQuote.quote}”</blockquote>
              <div className="quote-stage__foot">
                <div>
                  <p className="quote-stage__name">{safeQuote.name}</p>
                  {safeQuote.role && <p className="quote-stage__role">{safeQuote.role}</p>}
                </div>

                {activeQuotes.length > 1 && (
                  <div className="quote-stage__controls">
                    <button
                      type="button"
                      className="quote-nav-btn"
                      aria-label="Previous testimonial"
                      onClick={() =>
                        setQuoteIndex(
                          (prev) => (prev - 1 + activeQuotes.length) % activeQuotes.length
                        )
                      }
                    >
                      <IconChevronLeft />
                    </button>
                    <button
                      type="button"
                      className="quote-nav-btn"
                      aria-label="Next testimonial"
                      onClick={() => setQuoteIndex((prev) => (prev + 1) % activeQuotes.length)}
                    >
                      <IconChevronRight />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 9. AUDIT READINESS SELF-CHECK TEASER (Dark feature card on LIGHT section) */}
      <section className="section-pad section-light home-selfcheck" aria-labelledby="selfcheck-heading">
        <div className="container">
          <Reveal className="selfcheck-banner on-dark">
            <div className="selfcheck-banner__copy">
              <span className="section-label">Self-check tool</span>
              <h2 id="selfcheck-heading" className="h2-title">
                Are your books ready for year-end review?
              </h2>
              <p className="selfcheck-banner__desc">
                Answer ten yes or no questions on monthly reconciliations, vouchers, and tax
                matching to spot gaps early.
              </p>
            </div>
            <div className="selfcheck-banner__cta">
              <Button to="/resources/audit-check" variant="primary">
                Take the 2-minute self-check
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. LATEST INSIGHTS (LIGHT) */}
      <section className="section-pad section-light section-light--soft home-insights" aria-labelledby="home-insights-heading">
        <div className="container">
          <Reveal className="home-insights__head">
            <div>
              <span className="section-label">Insights</span>
              <h2 id="home-insights-heading" className="h2-title">
                Practical notes on audit and GST
              </h2>
            </div>
            <Link to="/insights" className="link-underline">
              <span>All insights</span>
              <span className="arrow-nudge">
                <IconArrowRight width={16} height={16} />
              </span>
            </Link>
          </Reveal>

          <div className="home-insights__grid">
            {latestArticles.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.06} className="home-insights__item">
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ ACCORDION (DARK) */}
      <section className="section-pad section-dark home-faq" aria-labelledby="home-faq-heading">
        <div className="container grid-12">
          <Reveal className="home-faq__left">
            <span className="section-label">Questions</span>
            <h2 id="home-faq-heading" className="h2-title">
              Questions clients ask me before they start
            </h2>
          </Reveal>

          <div className="home-faq__right">
            <div className="faq-list">
              {content.homeFaq.map((item, idx) => {
                const isOpen = openFaq === idx;
                const panelId = `home-faq-panel-${idx}`;
                const triggerId = `home-faq-trigger-${idx}`;
                return (
                  <Reveal
                    key={item.question}
                    delay={idx * 0.06}
                    className={`faq-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      id={triggerId}
                      type="button"
                      className="faq-item__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span className="faq-item__title">{item.question}</span>
                      <span className="faq-item__icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="faq-item__panel"
                    >
                      <div className="faq-item__panel-inner">
                        <p className="faq-item__detail">{item.answer}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 12. FINAL CTA BAND (LIGHT before dark Footer) */}
      <section className="section-pad section-light home-cta" aria-labelledby="home-cta-heading">
        <Reveal className="container home-cta__inner">
          <div className="home-cta__left">
            <h2 id="home-cta-heading" className="h2-title">
              Discuss your accounts or team training with Ganesh
            </h2>
            <p className="home-cta__sub">
              Write directly to review statutory filings, internal controls, or upcoming batches at
              LK Education Academy.
            </p>

            {(email || phone || whatsappNumber) && (
              <div className="home-cta__direct">
                {email && (
                  <a href={`mailto:${email}`} className="home-cta__channel">
                    <IconMail width={18} height={18} />
                    <span>{email}</span>
                  </a>
                )}
                {phone && (
                  <a href={phoneHref || `tel:${phone}`} className="home-cta__channel">
                    <IconPhone width={18} height={18} />
                    <span>{phone}</span>
                  </a>
                )}
                {whatsappNumber && (
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="home-cta__channel"
                  >
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="home-cta__actions">
            <Button to="/contact" variant="primary">
              Book a consultation
            </Button>
            <Button to="/academy" variant="secondary">
              Explore the Academy
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
