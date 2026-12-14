import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { IconPhone } from './Icons';
import './MobileBar.css';

export function MobileBar() {
  const { phone, phoneHref, whatsappNumber } = siteConfig.contact;
  const hasPhone = Boolean(phone.trim());
  const hasWa = Boolean(whatsappNumber.trim());

  useEffect(() => {
    document.body.classList.add('has-mobile-bar');
    return () => {
      document.body.classList.remove('has-mobile-bar');
    };
  }, []);

  return (
    <nav className="mobile-bar" aria-label="Quick mobile actions">
      {hasPhone && (
        <a
          href={phoneHref || `tel:${phone}`}
          className="mobile-bar__item"
        >
          <IconPhone width={18} height={18} />
          <span>Call</span>
        </a>
      )}

      {hasWa && (
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-bar__item"
        >
          <span>WhatsApp</span>
        </a>
      )}

      <Link to="/contact" className="mobile-bar__item mobile-bar__item--primary">
        Book consultation
      </Link>
    </nav>
  );
}

