import { Navigate } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { getAssetImage } from '../utils/assetImages';
import { ImageSlot } from '../components/ImageSlot';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import './ShowcaseGrid.css';

export function Activities() {
  const items = siteConfig.activities;

  if (items.length === 0) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="showcase-page">
      <PageMeta
        title="Activities & Awards"
        description="Seminars, campus workshops, and recognitions from Ganesh and LK Education Academy."
        path="/activities"
      />

      <section className="showcase-intro" aria-labelledby="activities-heading">
        <div className="container hero-enter">
          <span className="section-label">Activities &amp; Awards</span>
          <h1 id="activities-heading" className="h1-title">
            Seminars, workshops, and <span className="accent-word">sessions.</span>
          </h1>
        </div>
      </section>

      <section className="section-pad" aria-label="Recorded activities">
        <div className="container showcase-grid">
          {items.map((item, idx) => {
            const photoSrc = item.photoKey ? getAssetImage(item.photoKey) : '';
            return (
              <Reveal key={item.title} delay={(idx % 3) * 0.06} className="showcase-card">
                {photoSrc && (
                  <ImageSlot
                    src={photoSrc}
                    alt={item.title}
                    ratio="3 / 2"
                    className="showcase-card__photo"
                  />
                )}
                {item.year && <p className="showcase-card__meta">{item.year}</p>}
                <h2 className="h3-title">{item.title}</h2>
                {item.summary && <p className="showcase-card__note">{item.summary}</p>}
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
