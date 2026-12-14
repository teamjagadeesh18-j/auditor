import { siteConfig } from '../data/siteConfig';
import whatsappSvgRaw from '../assets/icons/whatsapp.svg?raw';
import './FloatingWhatsApp.css';

export function FloatingWhatsApp() {
  const number = siteConfig.contact.whatsappNumber.trim();
  if (!number) {
    return null;
  }

  const hasOfficialGlyph = whatsappSvgRaw && whatsappSvgRaw.includes('<svg');

  return (
    <a
      href={`https://wa.me/${number}`}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa"
      aria-label="Chat on WhatsApp"
    >
      {hasOfficialGlyph ? (
        <span
          className="floating-wa__glyph"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: whatsappSvgRaw }}
        />
      ) : (
        /* TODO: Add official WhatsApp SVG glyph to src/assets/icons/whatsapp.svg */
        <span className="floating-wa__todo" aria-hidden="true">
          TODO
        </span>
      )}
    </a>
  );
}
