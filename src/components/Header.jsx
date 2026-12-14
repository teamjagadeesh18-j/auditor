import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { content } from '../data/content';
import { siteConfig } from '../data/siteConfig';
import { Button } from './Button';
import logoMarkSrc from '../assets/art/logo-mark.svg';
import './Header.css';

const PRIMARY_NAV = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'LK Academy', to: '/academy' },
  { label: 'Resources', to: '/resources' },
  { label: 'Insights', to: '/insights' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });
  const listRef = useRef(null);
  const menuRef = useRef(null);
  const closeBtnRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const listEl = listRef.current;
      if (!listEl) return;
      const activeEl = listEl.querySelector('.site-header__link--active');
      if (!activeEl) {
        setIndicator((prev) => ({ ...prev, width: 0, ready: false }));
        return;
      }
      setIndicator({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        ready: true,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus the close button inside the overlay
    const raf = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }
      if (event.key === 'Tab' && menuRef.current) {
        const focusable = menuRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    toggleBtnRef.current?.focus();
  };

  const hasTestimonials =
    siteConfig.testimonials.clients.length > 0 ||
    siteConfig.testimonials.students.length > 0;
  const hasClientele = siteConfig.clientele.length > 0;
  const hasActivities = siteConfig.activities.length > 0;

  const mobileLinks = [
    ...PRIMARY_NAV,
    ...(hasTestimonials ? [{ label: 'Testimonials', to: '/testimonials' }] : []),
    ...(hasClientele ? [{ label: 'Clientele', to: '/clientele' }] : []),
    ...(hasActivities ? [{ label: 'Activities & Awards', to: '/activities' }] : []),
  ];

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <Link to="/" className="site-header__brand" aria-label="Ganesh — Home">
          <span
            className="site-header__monogram"
            aria-hidden="true"
            style={{
              maskImage: `url("${logoMarkSrc}")`,
              WebkitMaskImage: `url("${logoMarkSrc}")`,
            }}
          />
          <span className="site-header__brand-text">
            <span className="site-header__wordmark">{content.brand.name}</span>
            <span className="site-header__tagline">{content.brand.tagline}</span>
          </span>
        </Link>

        <nav className="site-header__nav" aria-label="Primary navigation">
          <ul ref={listRef} className="site-header__list">
            {PRIMARY_NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `site-header__link ${isActive ? 'site-header__link--active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li
              className="site-header__indicator"
              aria-hidden="true"
              style={{
                transform: `translateX(${indicator.left}px)`,
                width: `${indicator.width}px`,
                opacity: indicator.ready ? 1 : 0,
              }}
            />
          </ul>
        </nav>

        <div className="site-header__right">
          <Button to="/contact" variant="primary" className="site-header__cta">
            Book a consultation
          </Button>

          <button
            ref={toggleBtnRef}
            type="button"
            className="site-header__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={`site-header__burger ${menuOpen ? 'is-open' : ''}`} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {/* Full-screen mobile overlay */}
      <div
        ref={menuRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        hidden={!menuOpen}
      >
        <div className="container mobile-menu__inner">
          <div className="mobile-menu__top">
            <span className="site-header__wordmark">{content.brand.name}</span>
            <button
              ref={closeBtnRef}
              type="button"
              className="mobile-menu__close"
              aria-label="Close menu"
              onClick={closeMenu}
            >
              Close
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            <ul className="mobile-menu__list">
              {mobileLinks.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `mobile-menu__link ${isActive ? 'is-active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-menu__footer">
            <Button to="/contact" variant="white" onClick={closeMenu}>
              Book a consultation
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
