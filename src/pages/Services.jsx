import { content } from '../data/content';
import { siteConfig } from '../data/siteConfig';
import { hasIllustration } from '../data/illustrations';
import { Button } from '../components/Button';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { SectionImage } from '../components/SectionImage';
import './Services.css';

const SERVICE_ART = {
  'statutory-audit': { name: 'services-audit', side: 'right', eager: true },
  'gst-compliance': { name: 'services-gst', side: 'left', eager: false },
  'staff-training': { name: 'services-training', side: 'right', eager: false },
};

export function Services() {
  const services = content.servicesDetailed;
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl ? `${baseUrl}/` : '/' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: baseUrl ? `${baseUrl}/services` : '/services',
      },
    ],
  };

  return (
    <div className="services-page">
      <PageMeta
        title="Audit, Tax & Advisory Services"
        description="Statutory audit, tax audit, internal controls, GST compliance, business advisory, and in-house staff training led by Ganesh since 2014."
        path="/services"
        jsonLd={[breadcrumbSchema]}
      />

      {/* INTRO (DARK) */}
      <section className="services-intro section-dark on-dark" aria-labelledby="services-page-heading">
        <div className="container hero-enter">
          <span className="hero-label">Services</span>
          <h1 id="services-page-heading" className="h1-title services-intro__title">
            Audit, tax compliance, and advisory
          </h1>
          <p className="services-intro__sub">
            Six focused engagements for business owners, directors, and accounts departments, each
            with written checklists and plain-language reporting.
          </p>
        </div>
      </section>

      {/* STICKY INDEX + FULL SERVICE SECTIONS (LIGHT) */}
      <section className="section-pad section-light on-light services-body" aria-label="Detailed services">
        <div className="container services-layout">
          <aside className="services-index" aria-label="In-page service index">
            <p className="services-index__label">On this page</p>
            <nav>
              <ol className="services-index__list">
                {services.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="services-index__link">
                      <span>{item.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="services-sections">
            {services.map((service) => {
              const art = SERVICE_ART[service.id];
              const showArt = Boolean(art && hasIllustration(art.name));

              return (
                <Reveal
                  key={service.id}
                  as="article"
                  id={service.id}
                  className="service-block"
                >
                  <div
                    className={`service-block__top ${
                      showArt && art.side === 'left' ? 'service-block__top--img-left' : ''
                    }`}
                  >
                    <div className="service-block__head">
                      <h2 className="h2-title">{service.title}</h2>
                      <p className="service-block__summary">{service.summary}</p>
                      <p className="service-block__who-inline">
                        <span className="service-block__who-tag">Who it is for:</span>{' '}
                        {service.whoFor}
                      </p>
                    </div>

                    {showArt ? (
                      <div className="service-block__art">
                        <SectionImage
                          name={art.name}
                          bleed={art.side}
                          ratio="4 / 3"
                          eager={art.eager}
                        />
                      </div>
                    ) : (
                      <aside className="service-summary-card card-dark">
                        <div>
                          <h3 className="service-summary-card__title">{service.title}</h3>
                          <p className="service-summary-card__who">{service.whoFor}</p>
                        </div>
                        <Button
                          to={`/contact?service=${encodeURIComponent(service.title)}`}
                          variant="primary"
                        >
                          Discuss this service
                        </Button>
                      </aside>
                    )}
                  </div>

                  <div className="service-block__cols">
                    <div className="service-detail-plain">
                      <h3 className="service-block__subhead">What I check</h3>
                      <ul className="service-dash-list">
                        {service.whatICheck.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="service-detail-plain">
                      <h3 className="service-block__subhead">What you receive</h3>
                      <ul className="service-dash-list">
                        {service.whatYouReceive.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="service-checklist-plain">
                    <h3 className="service-block__subhead">Documents to keep ready</h3>
                    <ul className="service-doc-checklist">
                      {service.documentsChecklist.map((doc) => (
                        <li key={doc} className="service-doc-checklist__item">
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {showArt && (
                    <div className="service-block__action">
                      <Button
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        variant="primary"
                      >
                        Discuss this service
                      </Button>
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA (LIGHT before Dark Footer) */}
      <section
        className="section-pad section-light section-light--soft on-light services-cta"
        aria-labelledby="services-cta-heading"
      >
        <Reveal className="container services-cta__inner">
          <div>
            <h2 id="services-cta-heading" className="h2-title">
              Unsure which review your business needs?
            </h2>
            <p className="services-cta__sub">
              Take the 2-minute audit readiness self-check or write directly with your question.
            </p>
          </div>
          <div className="services-cta__actions">
            <Button to="/contact" variant="primary">
              Book a consultation
            </Button>
            <Button to="/resources/audit-check" variant="secondary">
              Audit readiness check
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
