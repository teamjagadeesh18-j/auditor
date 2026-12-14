import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { IconPhone } from './Icons';
import './MobileBar.css';

function IconChat({ width = 16, height = 16 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export function MobileBar() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  const [onLight, setOnLight] = useState(false);

  const { phone, phoneHref, whatsappNumber } = siteConfig.contact;
  const hasPhone = Boolean(phone.trim());
  const hasWa = Boolean(whatsappNumber.trim());
  const hasActions = hasPhone || hasWa;

  useEffect(() => {
    document.body.classList.add('has-mobile-bar');
    return () => {
      document.body.classList.remove('has-mobile-bar');
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('has-mobile-bar-visible', visible);
    return () => {
      document.body.classList.remove('has-mobile-bar-visible');
    };
  }, [visible]);

  useEffect(() => {
    if (pathname !== '/') {
      const id = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(id);
    }

    if (typeof IntersectionObserver === 'undefined') {
      const id = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(id);
    }

    let observer = null;
    let mutationObserver = null;

    const attach = (el) => {
      if (observer) observer.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            setVisible(!entry.isIntersecting);
          }
        },
        { threshold: 0, rootMargin: '0px' }
      );
      observer.observe(el);
    };

    const heroEl = document.getElementById('home-hero');
    if (heroEl) {
      attach(heroEl);
      return () => {
        if (observer) observer.disconnect();
      };
    }

    const id = window.requestAnimationFrame(() => setVisible(false));
    mutationObserver = new MutationObserver(() => {
      const el = document.getElementById('home-hero');
      if (el) {
        attach(el);
        mutationObserver.disconnect();
      }
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.cancelAnimationFrame(id);
      if (observer) observer.disconnect();
      if (mutationObserver) mutationObserver.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    if (!visible) return undefined;

    const updateTheme = () => {
      const x = Math.round(window.innerWidth / 2);
      const y = Math.max(1, window.innerHeight - 64);
      const el = document.elementFromPoint(x, y);
      setOnLight(Boolean(el && el.closest('.on-light, .section-light')));
    };

    const id = window.requestAnimationFrame(updateTheme);
    window.addEventListener('scroll', updateTheme, { passive: true });
    return () => {
      window.cancelAnimationFrame(id);
      window.removeEventListener('scroll', updateTheme);
    };
  }, [visible, pathname]);

  return (
    <nav
      className={`mobile-bar${visible ? ' is-visible' : ''}${onLight ? ' mobile-bar--light' : ''}${!hasActions ? ' mobile-bar--single' : ''}`}
      aria-label="Quick mobile actions"
      aria-hidden={!visible}
    >
      {hasActions && (
        <div className="mobile-bar__actions">
          {hasPhone && (
            <a
              href={phoneHref || `tel:${phone}`}
              className="mobile-bar__action"
              tabIndex={visible ? undefined : -1}
            >
              <IconPhone width={16} height={16} />
              <span>Call</span>
            </a>
          )}

          {hasWa && (
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-bar__action"
              tabIndex={visible ? undefined : -1}
            >
              <IconChat width={16} height={16} />
              <span>WhatsApp</span>
            </a>
          )}
        </div>
      )}

      <Link
        to="/contact"
        className="mobile-bar__book"
        tabIndex={visible ? undefined : -1}
      >
        Book
      </Link>
    </nav>
  );
}
