import { hasIllustration } from '../data/illustrations';
import { Button } from './Button';
import { IconCheck } from './Icons';
import { Reveal } from './Reveal';
import { SectionImage } from './SectionImage';
import './SplitFeature.css';

export function SplitFeature({
  id,
  image,
  side = 'right',
  bleed = 'right',
  eager = false,
  ratio,
  eyebrow,
  title,
  intro,
  items = [],
  listStyle = 'numbered',
  note,
  button,
  secondaryButton,
  bg = 'light',
  tone = 'sage',
  className = '',
  children,
}) {
  const imageExists = hasIllustration(image);
  const headingId = id ? `${id}-heading` : undefined;
  const themeClass = bg === 'dark' ? 'section-dark' : 'section-light';
  const toneClass = tone === 'copper' ? 'split-feature--copper' : '';
  const hasItems = items.length > 0;

  const renderHeading = () => (
    <>
      {eyebrow && (
        <span
          className={`section-label ${
            tone === 'copper' ? 'section-label--copper' : ''
          }`.trim()}
        >
          {eyebrow}
        </span>
      )}
      <h2 id={headingId} className="h2-title split-feature__title">
        {title}
      </h2>
      {intro && <p className="split-feature__intro">{intro}</p>}
    </>
  );

  const renderItems = () =>
    hasItems ? (
      <ol className="split-feature__items">
        {items.map((item, idx) => (
          <Reveal
            key={item.text}
            as="li"
            delay={idx * 0.06}
            className="split-feature__row"
          >
            {listStyle === 'numbered' ? (
              <span className="split-feature__num" aria-hidden="true">
                {String(idx + 1).padStart(2, '0')}
              </span>
            ) : (
              <span className="split-feature__tick" aria-hidden="true">
                <IconCheck width={18} height={18} />
              </span>
            )}
            <span className="split-feature__row-text">{item.text}</span>
          </Reveal>
        ))}
      </ol>
    ) : null;

  const renderFooter = () => (
    <>
      {note && <p className="split-feature__note">{note}</p>}
      {(button || secondaryButton) && (
        <div className="split-feature__actions">
          {button && (
            <Button
              to={button.to}
              href={button.href}
              variant={button.variant || 'primary'}
              onClick={button.onClick}
            >
              {button.label}
            </Button>
          )}
          {secondaryButton && (
            <Button
              to={secondaryButton.to}
              href={secondaryButton.href}
              variant={secondaryButton.variant || 'secondary'}
              onClick={secondaryButton.onClick}
            >
              {secondaryButton.label}
            </Button>
          )}
        </div>
      )}
    </>
  );

  return (
    <section
      id={id}
      className={`split-feature ${themeClass} ${toneClass} ${className}`.trim()}
      aria-labelledby={headingId}
    >
      <div className="container">
        {imageExists ? (
          <div
            className={`split-feature__grid ${
              side === 'left' ? 'split-feature__grid--img-left' : 'split-feature__grid--img-right'
            }`}
          >
            <Reveal className="split-feature__text">
              {renderHeading()}
              {renderItems()}
              {children}
              {renderFooter()}
            </Reveal>

            <div className="split-feature__media">
              <SectionImage name={image} bleed={bleed} eager={eager} ratio={ratio} />
            </div>
          </div>
        ) : (
          <div
            className={`split-feature__no-image ${
              hasItems || children ? 'split-feature__no-image--two-col' : ''
            }`}
          >
            <Reveal className="split-feature__lead">
              {renderHeading()}
              {renderFooter()}
            </Reveal>

            {(hasItems || children) && (
              <div className="split-feature__body">
                {renderItems()}
                {children}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
