import { useState } from 'react';
import './ImageSlot.css';

export function ImageSlot({
  src,
  alt,
  ratio = '4 / 3',
  className = '',
  rounded = false,
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return null;
  }

  return (
    <figure
      className={`img-slot ${rounded ? 'img-slot--round' : ''} ${className}`.trim()}
      style={{ aspectRatio: ratio }}
    >
      <img
        src={src}
        alt={alt}
        width={1200}
        height={900}
        className="img-slot__img"
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </figure>
  );
}
