import { useMemo, useState } from 'react';
import { ARTICLE_CATEGORIES, articles } from '../data/articles';
import { siteConfig } from '../data/siteConfig';
import { hasIllustration } from '../data/illustrations';
import { ArticleCard } from '../components/ArticleCard';
import { Button } from '../components/Button';
import { IconSearch } from '../components/Icons';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { SectionImage } from '../components/SectionImage';
import './Insights.css';

const QUICK_CATEGORIES = [
  {
    title: 'Audit Readiness',
    caption: 'Working papers & controls',
    category: 'Audit & Assurance',
  },
  {
    title: 'GST & Tax Desk',
    caption: 'Reconciliations & filings',
    category: 'Tax & GST',
  },
  {
    title: 'Compliance Calendar',
    caption: 'Monthly & annual habits',
    category: 'Compliance',
  },
  {
    title: 'Career & Training',
    caption: 'For students & graduates',
    category: 'Career & Training',
  },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Insights() {
  const hasDeskArt = hasIllustration('insights-desk');
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(9);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  const sortedArticles = useMemo(
    () => [...articles].sort((a, b) => b.date.localeCompare(a.date)),
    []
  );

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortedArticles.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [sortedArticles, selectedCategory, query]);

  const displayedArticles = filteredArticles.slice(0, visibleCount);
  const hasMore = filteredArticles.length > visibleCount;

  function clearFilters() {
    setQuery('');
    setSelectedCategory('All');
    setVisibleCount(9);
  }

  function handleQuickCategory(category) {
    setSelectedCategory(category);
    setVisibleCount(9);
    const gridEl = document.getElementById('insights-grid-section');
    if (gridEl) {
      gridEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleNewsletterSubmit(event) {
    event.preventDefault();
    if (!newsletterEmail.trim() || !EMAIL_RE.test(newsletterEmail.trim())) {
      setNewsletterError('Enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterDone(true);
  }

  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl ? `${baseUrl}/` : '/' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Insights',
        item: baseUrl ? `${baseUrl}/insights` : '/insights',
      },
    ],
  };

  return (
    <div className="insights-page">
      <PageMeta
        title="Insights on Audit, GST & Accounting"
        description="Practical notes from Ganesh on statutory audit readiness, monthly GST reconciliations, compliance habits, and accounting careers."
        path="/insights"
        jsonLd={[breadcrumbSchema]}
      />

      {/* 1. INTRO (DARK) */}
      <section className="insights-intro section-light on-light" aria-labelledby="insights-banner-title">
        <div className="container">
          <div className={hasDeskArt ? 'insights-intro__head-grid' : ''}>
            <div className="insights-intro__copy hero-enter">
              <span className="hero-label">Insights from practice</span>
              <h1 id="insights-banner-title" className="h1-title insights-intro__title">
                Notes for businesses and students
              </h1>
              <p className="insights-intro__sub">
                Plain explanations on audit readiness, GST reconciliations, compliance checklists,
                and accounting careers.
              </p>
            </div>

            {hasDeskArt && (
              <div className="insights-intro__art-wrap">
                <SectionImage
                  name="insights-desk"
                  ratio="4 / 3"
                  eager
                  className="insights-intro__art"
                />
              </div>
            )}
          </div>

          <div className="insights-controls hero-enter hero-enter--d1">
            <div className="insights-search">
              <label htmlFor="insights-search-input" className="sr-only">
                Search insights articles
              </label>
              <span className="insights-search__icon" aria-hidden="true">
                <IconSearch />
              </span>
              <input
                id="insights-search-input"
                type="search"
                className="insights-search__input"
                placeholder="Search GST, audit, compliance, Tally..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(9);
                }}
              />
            </div>

            <div className="insights-chips" role="group" aria-label="Filter by category">
              {ARTICLE_CATEGORIES.map((category) => {
                const isPressed = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isPressed}
                    className={`insights-chip ${isPressed ? 'is-selected' : ''}`}
                    onClick={() => {
                      setSelectedCategory(category);
                      setVisibleCount(9);
                    }}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. ARTICLE GRID (LIGHT) */}
      <section
        id="insights-grid-section"
        className="section-pad section-light on-light insights-grid-section"
        aria-label="Articles list"
      >
        <div className="container">
          <p className="insights-count" role="status">
            Showing {filteredArticles.length}{' '}
            {filteredArticles.length === 1 ? 'article' : 'articles'}
          </p>

          {filteredArticles.length === 0 ? (
            <div className="insights-empty">
              <p className="insights-empty__text">No articles match that search.</p>
              <Button variant="secondary" onClick={clearFilters}>
                Clear filters
              </Button>
            </div>
          ) : (
            <>
              <div className="insights-grid">
                {displayedArticles.map((article, idx) => (
                  <Reveal
                    key={article.slug}
                    delay={(idx % 3) * 0.15}
                    className="insights-grid__item"
                  >
                    <ArticleCard article={article} />
                  </Reveal>
                ))}
              </div>

              {hasMore && (
                <div className="insights-load-more">
                  <Button
                    variant="secondary"
                    onClick={() => setVisibleCount((prev) => prev + 6)}
                  >
                    Load more articles
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* 3. BROWSE BY CATEGORY (LIGHT soft) */}
      <section className="section-pad section-light section-light--soft on-light insights-browse" aria-labelledby="insights-browse-heading">
        <div className="container">
          <Reveal>
            <span className="section-label">Topics</span>
            <h2 id="insights-browse-heading" className="h2-title">
              Browse by topic
            </h2>
          </Reveal>

          <div className="insights-browse__grid">
            {QUICK_CATEGORIES.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.12}>
                <button
                  type="button"
                  className="insights-browse-card"
                  style={{ width: '100%' }}
                  onClick={() => handleQuickCategory(item.category)}
                >
                  <span className="insights-browse-card__title">{item.title}</span>
                  <span className="insights-browse-card__caption">{item.caption}</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. NEWSLETTER BAND (LIGHT before Dark Footer) */}
      <section className="section-pad section-light on-light insights-newsletter" aria-labelledby="newsletter-heading">
        <Reveal className="container grid-12 insights-newsletter__grid">
          <div className="insights-newsletter__left">
            <span className="section-label">Monthly notes</span>
            <h2 id="newsletter-heading" className="h2-title">
              Practical compliance notes, once a month
            </h2>
            <p className="insights-newsletter__sub">
              A brief digest of audit preparation reminders and upcoming LK Education Academy batch
              dates.
            </p>
          </div>

          <div className="insights-newsletter__right">
            {newsletterDone ? (
              <p className="insights-newsletter__success" role="status">
                Thank you — {newsletterEmail} has been noted for the monthly digest.
              </p>
            ) : (
              <form onSubmit={handleNewsletterSubmit} noValidate className="insights-newsletter__form">
                <div className="insights-newsletter__input-wrap">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    placeholder="you@example.com"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    aria-invalid={Boolean(newsletterError)}
                    aria-describedby={newsletterError ? 'newsletter-err' : undefined}
                  />
                  <Button type="submit" variant="primary">
                    Subscribe
                  </Button>
                </div>
                {newsletterError && (
                  <p id="newsletter-err" className="insights-newsletter__error" role="alert">
                    {newsletterError}
                  </p>
                )}
                <p className="insights-newsletter__note">No spam. Unsubscribe anytime.</p>
              </form>
            )}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
