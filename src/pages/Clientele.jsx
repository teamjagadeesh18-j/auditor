import { Navigate } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { getAssetImage } from '../utils/assetImages';
import { ImageSlot } from '../components/ImageSlot';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import './ShowcaseGrid.css';

export function Clientele() {
  const items = siteConfig.clientele;

  if (items.length === 0) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="showcase-page">
      <PageMeta
        title="Clientele"
        description="Organisations and institutions supported by Ganesh's audit and advisory practice."
        path="/clientele"
      />

      <section className="showcase-intro" aria-labelledby="clientele-heading">
        <div className="container hero-enter">
          <span className="section-label">Clientele</span>
          <h1 id="clientele-heading" className="h1-title">
            Organisations we work <span className="accent-word">with.</span>
          </h1>
        </div>
      </section>

      <section className="section-pad" aria-label="Verified clientele">
        <div className="container showcase-grid">
          {items.map((item, idx) => {
            const logoSrc = item.logoKey ? getAssetImage(item.logoKey) : '';
            return (
              <Reveal key={item.name} delay={(idx % 3) * 0.06} className="showcase-card">
                {logoSrc && <ImageSlot src={logoSrc} alt={item.name} ratio="3 / 2" />}
                {item.sector && <p className="showcase-card__meta">{item.sector}</p>}
                <h2 className="h3-title">{item.name}</h2>
                {item.summary && <p className="showcase-card__note">{item.summary}</p>}
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
