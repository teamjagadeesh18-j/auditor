import { content } from '../data/content';
import { siteConfig } from '../data/siteConfig';
import { hasIllustration } from '../data/illustrations';
import {
  IconDownload,
  IconFileText,
} from '../components/Icons';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { SectionImage } from '../components/SectionImage';
import { SplitFeature } from '../components/SplitFeature';
import './Resources.css';

export function Resources() {
  const pdfs = content.resourcesPdfs;
  const hasLibraryArt = hasIllustration('resources-library');
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl ? `${baseUrl}/` : '/' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Resources',
        item: baseUrl ? `${baseUrl}/resources` : '/resources',
      },
    ],
  };

  return (
    <div className="resources-page">
      <PageMeta
        title="Audit Checklists & Resources"
        description="Practical document checklists, downloadable guides, and a 10-question audit readiness self-check for businesses and accounts teams."
        path="/resources"
        jsonLd={[breadcrumbSchema]}
      />

      {/* INTRO (DARK) */}
      <section className="resources-intro section-light on-light" aria-labelledby="resources-heading">
        <div
          className={`container ${
            hasLibraryArt ? 'resources-intro__grid' : ''
          }`}
        >
          <div className="resources-intro__copy hero-enter">
            <span className="hero-label">Resources</span>
            <h1 id="resources-heading" className="h1-title resources-intro__title">
              Checklists and practical tools
            </h1>
            <p className="resources-intro__sub">
              Reference checklists and self-assessment tools to help your accounts desk stay
              organised before statutory and tax reviews.
            </p>
          </div>

          {hasLibraryArt && (
            <div className="resources-intro__art">
              <SectionImage name="resources-library" bleed="right" eager />
            </div>
          )}
        </div>
      </section>

      {/* FEATURED INTERACTIVE TOOL (LIGHT SplitFeature) */}
      <SplitFeature
        id="resources-selfcheck"
        image="resources-check"
        side="left"
        bg="light"
        listStyle="dash"
        eyebrow="Interactive self-check"
        title="10-Question Audit Readiness Check"
        intro="Review ten routine accounting habits across bank reconciliations, primary vouchers, GST matching, and asset records in under two minutes."
        items={[
          {
            text: 'Bank, cash, and suspense ledgers reconciled every month',
          },
          {
            text: 'GST input credit and TDS challans matched against portal records',
          },
          {
            text: 'Fixed asset register, inventory sheets, and primary vouchers in order',
          },
        ]}
        note={content.auditSelfCheck.disclaimer}
        button={{ label: 'Take the self-check', to: '/resources/audit-check' }}
      />

      {/* DOWNLOADABLE PDFS (Rendered when content.resourcesPdfs has entries) */}
      {pdfs.length > 0 && (
        <section className="section-pad resources-pdfs" aria-labelledby="pdfs-heading">
          <div className="container">
            <Reveal>
              <span className="section-label">Downloads</span>
              <h2 id="pdfs-heading" className="h2-title">
                Reference PDFs
              </h2>
            </Reveal>

            <div className="pdfs-grid">
              {pdfs.map((pdf, idx) => (
                <Reveal key={pdf.filename} delay={idx * 0.06} className="pdf-card">
                  <div>
                    <div className="pdf-card__top">
                      <IconFileText />
                      {pdf.category && <span className="pdf-card__cat">{pdf.category}</span>}
                    </div>
                    <h3 className="h3-title pdf-card__title">{pdf.title}</h3>
                    <p className="pdf-card__desc">{pdf.description}</p>
                  </div>
                  <div className="pdf-card__foot">
                    <a
                      href={`/downloads/${pdf.filename}`}
                      download
                      className="link-underline"
                    >
                      <IconDownload width={16} height={16} />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* REFERENCE DOCUMENT CHECKLISTS (LIGHT, plain hairline lists) */}
      <section className="section-pad section-light section-light--soft on-light resources-checklists" aria-labelledby="doc-lists-heading">
        <div className="container">
          <Reveal>
            <span className="section-label">Preparation</span>
            <h2 id="doc-lists-heading" className="h2-title">
              Core schedules to keep organised
            </h2>
          </Reveal>

          <div className="ref-lists-grid">
            {content.servicesDetailed.slice(0, 4).map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.06} className="ref-list-plain">
                <h3 className="h3-title">{service.title}</h3>
                <ul className="ref-list-plain__items">
                  {service.documentsChecklist.map((doc) => (
                    <li key={doc}>
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

