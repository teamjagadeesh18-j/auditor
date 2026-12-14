import { siteConfig } from '../data/siteConfig';

/**
 * Submits form payload as JSON to import.meta.env.VITE_FORM_ENDPOINT.
 * Falls back to a pre-filled mailto: link when VITE_FORM_ENDPOINT is not set
 * and siteConfig.contact.email is available; otherwise resolves locally.
 */
export async function submitForm({ formType, payload, honeypot = '' }) {
  // Silent honeypot trap for automated spam bots
  if (honeypot && honeypot.trim() !== '') {
    return { ok: true, mode: 'honeypot' };
  }

  const endpoint = import.meta.env.VITE_FORM_ENDPOINT;

  if (endpoint && endpoint.trim() !== '') {
    const response = await fetch(endpoint.trim(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        formType,
        submittedAt: new Date().toISOString(),
        ...payload,
      }),
    });

    if (!response.ok) {
      throw new Error('Could not send your message right now. Please try again.');
    }

    return { ok: true, mode: 'endpoint' };
  }

  const fallbackEmail = siteConfig.contact.email.trim();
  if (fallbackEmail && typeof window !== 'undefined') {
    const subject = encodeURIComponent(`${formType} — Website Enquiry`);
    const lines = Object.entries(payload)
      .filter(([, val]) => Boolean(val))
      .map(([key, val]) => `${key}: ${val}`)
      .join('\n');
    const body = encodeURIComponent(lines);
    window.location.href = `mailto:${fallbackEmail}?subject=${subject}&body=${body}`;
    return { ok: true, mode: 'mailto' };
  }

  return { ok: true, mode: 'local' };
}

