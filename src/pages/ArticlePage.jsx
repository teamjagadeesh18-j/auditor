import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { articles, formatArticleDate } from '../data/articles';
import { siteConfig } from '../data/siteConfig';
import { ArticleCard } from '../components/ArticleCard';
import { Button } from '../components/Button';
import { IconCheck, IconLink } from '../components/Icons';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import './ArticlePage.css';

export function ArticlePage() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);
  const whatsappNumber = siteConfig.contact.whatsappNumber.trim();

  const bodyRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!article) return undefined;

    const updateProgress = () => {
      const el = bodyRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight * 0.5;
      if (total <= 0) {
        setProgress(100);
        return;
      }
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      setProgress(Math.round((scrolled / total) * 100));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [article]);

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  if (!article) {
    return (
      <section className="section-pad article-not-found">
        <PageMeta
          title="Article not found"
          description="The requested article could not be found."
          path="/insights"
        />
        <div className="container">
          <span className="section-label">404</span>
          <h1 className="h1-title">Article not found</h1>
          <p className="article-not-found__text">
            The note you requested may have been moved or the link may be incomplete.
          </p>
          <Button to="/insights" variant="primary">
            Back to all insights
          </Button>
        </div>
      </section>
    );
  }

  const sameCategory = articles.filter(
    (item) => item.category === article.category && item.slug !== article.slug
  );
  const others = articles.filter(
    (item) => item.category !== article.category && item.slug !== article.slug
  );
  const related = [...sameCategory, ...others].slice(0, 3);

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
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: baseUrl ? `${baseUrl}/insights/${article.slug}` : `/insights/${article.slug}`,
      },
    ],
  };

  return (
    <article className="article-page">
      <PageMeta
        title={article.title}
        description={article.excerpt}
        path={`/insights/${article.slug}`}
        type="article"
        jsonLd={[breadcrumbSchema]}
      />

      {/* Reading progress bar */}
      <div className="article-progress" aria-hidden="true">
        <div className="article-progress__bar" style={{ width: `${progress}%` }} />
      </div>

      <header className="article-header section-sage on-sage">
        <div className="article-shell hero-enter">
          <Link to="/insights" className="article-back">
            &larr; All insights
          </Link>
          <span className="article-header__category">{article.category}</span>
          <h1 className="h1-title article-header__title">{article.title}</h1>

          <div className="article-header__bar">
            <div className="article-header__meta">
              <span>{article.author}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{article.readMinutes} min read</span>
            </div>

            <button
              type="button"
              className="article-share-btn"
              onClick={handleCopyLink}
            >
              {copied ? <IconCheck width={16} height={16} /> : <IconLink width={16} height={16} />}
              <span>{copied ? 'Link copied' : 'Copy link'}</span>
            </button>
          </div>
        </div>
      </header>

      <div ref={bodyRef} className="section-pad section-light on-light article-main">
        <div className="article-shell">
          <Reveal className="article-body prose-body">
            {article.body.map((block, idx) => {
              if (block.type === 'h2') {
                return <h2 key={idx}>{block.text}</h2>;
              }
              if (block.type === 'list') {
                return (
                  <ul key={idx}>
                    {block.items.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                );
              }
              if (block.type === 'quote') {
                return (
                  <blockquote key={idx}>
                    <p>{block.text}</p>
                  </blockquote>
                );
              }
              return <p key={idx}>{block.text}</p>;
            })}
          </Reveal>

          <Reveal className="article-author-box">
            <p>
              Written by <strong>Ganesh</strong>, practising auditor since{' '}
              {siteConfig.practiceStartYear} and founder of LK Education Academy.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="article-cta-box">
            <div>
              <h2 className="h3-title">Have a question about this topic?</h2>
              <p className="article-cta-box__sub">
                Write directly to discuss your books or upcoming LK Education Academy batches.
              </p>
            </div>
            <div className="article-cta-box__actions">
              <Button to="/contact" variant="primary">
                Contact Ganesh
              </Button>
              {whatsappNumber && (
                <Button
                  href={`https://wa.me/${whatsappNumber}`}
                  external
                  variant="secondary"
                >
                  WhatsApp
                </Button>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      <section className="section-pad bg-off-white article-related" aria-labelledby="related-heading">
        <div className="container">
          <Reveal>
            <h2 id="related-heading" className="h2-title article-related__heading">
              Related notes
            </h2>
          </Reveal>
          <div className="article-related__grid">
            {related.map((item, idx) => (
              <Reveal key={item.slug} delay={idx * 0.06}>
                <ArticleCard article={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
