import { useEffect, useRef, useState } from 'react';
import { Reveal } from './Reveal';
import './PhotoMarquee.css';

function buildHalf(items, minTiles = 8) {
  if (!Array.isArray(items) || items.length === 0) return [];
  const repeated = [];
  while (repeated.length < minTiles) {
    repeated.push(...items);
  }
  return repeated;
}

function MarqueeRow({ items, direction = 'left', offset = false }) {
  const firstCopyCount = items.length;
  const half = buildHalf(items, 8);

  return (
    <div className="photo-marquee__row">
      <div className={`photo-marquee__offset ${offset ? 'is-offset' : ''}`}>
        <div
          className={`photo-marquee__track ${
            direction === 'right' ? 'photo-marquee__track--right' : 'photo-marquee__track--left'
          }`}
        >
          <ul className="photo-marquee__group">
            {half.map((photo, idx) => {
              const isPrimaryCopy = idx < firstCopyCount;
              return (
                <li
                  key={`a-${idx}-${photo.src}`}
                  className="photo-marquee__tile"
                  aria-hidden={isPrimaryCopy ? undefined : 'true'}
                >
                  <img
                    src={photo.src}
                    alt={isPrimaryCopy ? photo.alt : ''}
                    width={photo.width || 640}
                    height={photo.height || 336}
                    loading="lazy"
                    decoding="async"
                    className="photo-marquee__img"
                  />
                </li>
              );
            })}
          </ul>

          <ul className="photo-marquee__group photo-marquee__group--clone" aria-hidden="true">
            {half.map((photo, idx) => (
              <li key={`b-${idx}-${photo.src}`} className="photo-marquee__tile">
                <img
                  src={photo.src}
                  alt=""
                  width={photo.width || 640}
                  height={photo.height || 336}
                  loading="lazy"
                  decoding="async"
                  className="photo-marquee__img"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function PhotoMarquee({ data }) {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!data) return null;
  const rowOne = Array.isArray(data.rowOne) ? data.rowOne.filter((p) => p?.src) : [];
  const rowTwo = Array.isArray(data.rowTwo) ? data.rowTwo.filter((p) => p?.src) : [];
  const total = rowOne.length + rowTwo.length;

  if (total < 6 || rowOne.length === 0 || rowTwo.length === 0) {
    return null;
  }

  const showHeading = data.showHeading !== false;

  return (
    <section
      ref={sectionRef}
      className={`photo-marquee on-light ${inView ? '' : 'is-offscreen'}`.trim()}
      aria-label="Photos from training sessions and practice"
    >
      {showHeading && (
        <div className="container">
          <Reveal className="photo-marquee__head">
            <span className="section-label">From the classroom and the field</span>
            <h2 className="h2-title">Training sessions and practice in photos</h2>
          </Reveal>
        </div>
      )}

      <div
        className="photo-marquee__rows"
        tabIndex={0}
        aria-label="Photo gallery strip; hover or focus to pause"
      >
        <MarqueeRow items={rowOne} direction="left" />
        <MarqueeRow items={rowTwo} direction="right" offset />
      </div>
    </section>
  );
}
