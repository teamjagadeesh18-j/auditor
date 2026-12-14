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
  // Each half has at least 9 tiles (~3,200px wide) so translateX(-50% <-> 0)
  // always covers wide desktop viewports with zero gap or jump.
  const firstCopyCount = items.length;
  const half = buildHalf(items, 9);

  return (
    <div className="photo-marquee__row">
      <div className={`photo-marquee__offset ${offset ? 'is-offset' : ''}`}>
        <div
          className={`photo-marquee__track ${
            direction === 'right' ? 'photo-marquee__track--right' : 'photo-marquee__track--left'
          }`}
        >
          {/* First half: primary copy (with alt text) + extra repeats to fill wide viewports */}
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
                    width={photo.width || 1280}
                    height={photo.height || 672}
                    loading={idx < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="photo-marquee__img"
                  />
                </li>
              );
            })}
          </ul>

          {/* Second identical half for seamless -50% / 0% loop */}
          <ul className="photo-marquee__group photo-marquee__group--clone" aria-hidden="true">
            {half.map((photo, idx) => (
              <li key={`b-${idx}-${photo.src}`} className="photo-marquee__tile">
                <img
                  src={photo.src}
                  alt=""
                  width={photo.width || 1280}
                  height={photo.height || 672}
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
      className="photo-marquee on-light"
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
