import { Link } from 'react-router-dom';
import { content } from '../data/content';
import { siteConfig } from '../data/siteConfig';
import './Footer.css';

/*
 * To enable the illustrated skyline above the green footer band, place a
 * single-colour panoramic SVG silhouette at:
 *   src/assets/art/footer-skyline.svg
 * Vite picks it up automatically via import.meta.glob below.
 */
const skylineModules = import.meta.glob('../assets/art/footer-skyline.svg', {
  eager: true,
  import: 'default',
});
const skylineSrc = skylineModules['../assets/art/footer-skyline.svg'] || '';

export function SkylineFooter() {
  const { brand } = content;
  const { contact, social, testimonials, clientele, activities } = siteConfig;

  const hasContactDetails = Boolean(
    contact.email || contact.phone || contact.address || contact.mapExternalUrl
  );
  const hasSocial = Boolean(social.linkedin || social.instagram);
  const hasTestimonials =
    testimonials.clients.length > 0 || testimonials.students.length > 0;

  const links = [
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'LK Academy', to: '/academy' },
    { label: 'Resources', to: '/resources' },
    { label: 'Audit Self-Check', to: '/resources/audit-check' },
    { label: 'Insights', to: '/insights' },
    ...(hasTestimonials ? [{ label: 'Testimonials', to: '/testimonials' }] : []),
    ...(clientele.length > 0 ? [{ label: 'Clientele', to: '/clientele' }] : []),
    ...(activities.length > 0 ? [{ label: 'Activities & Awards', to: '/activities' }] : []),
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <footer className="skyline-footer">
      {skylineSrc && (
        <div className="skyline-band" aria-hidden="true">
          <div
            className="skyline-mask"
            style={{
              WebkitMaskImage: `url(${skylineSrc})`,
              maskImage: `url(${skylineSrc})`,
            }}
          />
        </div>
      )}

      <div className="site-footer on-dark">
        <div className="container">
          <div className="site-footer__top">
            <div className="site-footer__brand-col">
              <Link to="/" className="site-footer__wordmark">
                {brand.name}
              </Link>
              <p className="site-footer__tagline">
                Practising auditor since {siteConfig.practiceStartYear} and founder of{' '}
                {brand.academyName}.
              </p>

              {hasSocial && (
                <div className="site-footer__socials">
                  {social.linkedin && (
                    <a href={social.linkedin} target="_blank" rel="noopener noreferrer">
                      LinkedIn
                    </a>
                  )}
                  {social.instagram && (
                    <a href={social.instagram} target="_blank" rel="noopener noreferrer">
                      Instagram
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="site-footer__col">
              <h2 className="site-footer__label">Pages</h2>
              <ul className="site-footer__links">
                {links.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="site-footer__col">
              <h2 className="site-footer__label">Enquiries</h2>
              {hasContactDetails ? (
                <ul className="site-footer__contact">
                  {contact.email && (
                    <li>
                      <a href={`mailto:${contact.email}`}>{contact.email}</a>
                    </li>
                  )}
                  {contact.phone && (
                    <li>
                      <a href={contact.phoneHref || `tel:${contact.phone}`}>{contact.phone}</a>
                    </li>
                  )}
                  {contact.address && <li>{contact.address}</li>}
                  {contact.mapExternalUrl && (
                    <li>
                      <a href={contact.mapExternalUrl} target="_blank" rel="noopener noreferrer">
                        Open in Google Maps
                      </a>
                    </li>
                  )}
                </ul>
              ) : (
                <p className="site-footer__direct-note">
                  Write directly via the <Link to="/contact">contact form</Link> for audit or Academy
                  enquiries.
                </p>
              )}
            </div>
          </div>

          <div className="site-footer__disclaimer">
            <p>{brand.disclaimer}</p>
          </div>

          <div className="site-footer__bottom">
            <p className="site-footer__copyright">{brand.copyright}</p>
            <div className="site-footer__legal">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export { SkylineFooter as Footer };
