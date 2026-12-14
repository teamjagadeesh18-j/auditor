import { getIllustration } from '../data/illustrations';
import { Reveal } from './Reveal';
import './SectionImage.css';

export function SectionImage({
  name,
  bleed,
  eager = false,
  ratio,
  sizes = '(max-width: 900px) 100vw, 50vw',
  className = '',
}) {
  const item = getIllustration(name);
  if (!item || !item.src) return null;

  const bleedClass =
    bleed === 'right'
      ? 'section-image__img--bleed-right'
      : bleed === 'left'
        ? 'section-image__img--bleed-left'
        : '';

  const frameStyle = ratio ? { '--section-image-ratio': ratio } : undefined;

  const figure = (
    <figure className={`section-image ${className}`.trim()} style={frameStyle}>
      <img
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`section-image__img ${bleedClass}`.trim()}
      />
    </figure>
  );

  if (eager) {
    return <div className="hero-enter hero-enter--d1">{figure}</div>;
  }

  return <Reveal>{figure}</Reveal>;
}

