import { useEffect, useRef, useState } from 'react';
import './HeroMarquee.css';

const svgProps = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
};

// Our own simple line icons (no brand marks)
const ICONS = {
  ledger: (
    <svg {...svgProps}>
      <path d="M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2z" />
      <path d="M5 19a2 2 0 0 1 2-2h12" />
      <path d="M9 7h6M9 11h6" />
    </svg>
  ),
  calculator: (
    <svg {...svgProps}>
      <rect x="5" y="2.5" width="14" height="19" rx="2" />
      <rect x="8" y="5.5" width="8" height="4" rx="0.5" />
      <path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01" />
    </svg>
  ),
  invoice: (
    <svg {...svgProps}>
      <path d="M6 2.5h12v19l-3-2-3 2-3-2-3 2z" />
      <path d="M9 7.5h6M9 11h6M9 14.5h3.5" />
    </svg>
  ),
  magnifier: (
    <svg {...svgProps}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.4-4.4" />
    </svg>
  ),
  book: (
    <svg {...svgProps}>
      <path d="M12 6.5C10 5 7 4.5 3.5 5v13.5c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z" />
      <path d="M12 6.5V20" />
    </svg>
  ),
  grid: (
    <svg {...svgProps}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <path d="M3.5 9.5h17M3.5 15h17M9.5 3.5v17" />
    </svg>
  ),
  people: (
    <svg {...svgProps}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6.5 6.5 0 0 1 3.5 5.8" />
    </svg>
  ),
  cap: (
    <svg {...svgProps}>
      <path d="m2 9 10-5 10 5-10 5z" />
      <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
      <path d="M22 9v5" />
    </svg>
  ),
  compass: (
    <svg {...svgProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5z" />
    </svg>
  ),
};

function Group({ items, clone = false }) {
  return (
    <ul
      className={`hero-marquee__group ${clone ? 'hero-marquee__group--clone' : ''}`.trim()}
      aria-hidden={clone ? 'true' : undefined}
    >
      {items.map((item) => (
        <li key={item.label} className="hero-marquee__item">
          <span className="hero-marquee__chip">{ICONS[item.icon] || ICONS.ledger}</span>
          <span className="hero-marquee__label">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function HeroMarquee({ items }) {
  const rootRef = useRef(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '80px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <div
      ref={rootRef}
      className={`hero-marquee ${inView ? '' : 'is-offscreen'}`.trim()}
      role="region"
      aria-label="Services and training areas"
      tabIndex={0}
    >
      <div className="hero-marquee__track">
        <Group items={items} />
        <Group items={items} clone />
        <Group items={items} clone />
        <Group items={items} clone />
      </div>
    </div>
  );
}

