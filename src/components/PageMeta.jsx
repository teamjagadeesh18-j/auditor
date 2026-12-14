import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => {
    if (v) el.setAttribute(k, v);
  });
}

function cleanJsonLd(value) {
  if (Array.isArray(value)) {
    const arr = value.map(cleanJsonLd).filter((v) => v !== undefined && v !== '');
    return arr.length > 0 ? arr : undefined;
  }
  if (value && typeof value === 'object') {
    const out = {};
    Object.entries(value).forEach(([k, v]) => {
      const cleaned = cleanJsonLd(v);
      if (cleaned !== undefined && cleaned !== '') {
        out[k] = cleaned;
      }
    });
    return Object.keys(out).length > 0 ? out : undefined;
  }
  if (value === null || value === undefined || value === '') return undefined;
  return value;
}

export function PageMeta({ title, description, path = '/', type = 'website', jsonLd = [] }) {
  useEffect(() => {
    const fullTitle = title.includes('Ganesh') ? title : `${title} | Ganesh`;
    document.title = fullTitle;

    const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
    const canonicalUrl = baseUrl ? `${baseUrl}${path}` : '';
    const ogImage = baseUrl ? `${baseUrl}/og-image.jpg` : '/og-image.jpg';

    if (description) {
      upsertMeta('meta[name="description"]', { name: 'description', content: description });
      upsertMeta('meta[property="og:description"]', {
        property: 'og:description',
        content: description,
      });
      upsertMeta('meta[name="twitter:description"]', {
        name: 'twitter:description',
        content: description,
      });
    }

    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: fullTitle });
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: type });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: ogImage });
    upsertMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: fullTitle });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: ogImage });

    if (canonicalUrl) {
      upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
      let link = document.head.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', canonicalUrl);
    }

    // Manage JSON-LD script tags
    const existing = document.head.querySelectorAll('script[data-page-jsonld="true"]');
    existing.forEach((node) => node.remove());

    const schemas = (Array.isArray(jsonLd) ? jsonLd : [jsonLd])
      .map(cleanJsonLd)
      .filter(Boolean);

    schemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-page-jsonld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    return () => {
      const nodes = document.head.querySelectorAll('script[data-page-jsonld="true"]');
      nodes.forEach((node) => node.remove());
    };
  }, [title, description, path, type, jsonLd]);

  return null;
}

