import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { content } from '../data/content';
import { siteConfig } from '../data/siteConfig';
import { submitForm } from '../utils/submitForm';
import { Button } from '../components/Button';
import { IconMail, IconMapPin, IconPhone } from '../components/Icons';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { SectionImage } from '../components/SectionImage';
import './Contact.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const AUDIENCE_OPTIONS = [
  'Business client',
  'Professional student',
  'College student',
  'Company staff training',
];

export function Contact() {
  const { contact, social } = siteConfig;
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service') || '';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    audience: serviceParam.toLowerCase().includes('training')
      ? 'Company staff training'
      : AUDIENCE_OPTIONS[0],
    companyName: '',
    staffCount: '',
    message: serviceParam ? `Enquiring regarding: ${serviceParam}\n\n` : '',
    honeypot: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [submitError, setSubmitError] = useState('');

  const isCompanyTraining = form.audience === 'Company staff training';

  const hasEmail = Boolean(contact.email.trim());
  const hasPhoneOrWa = Boolean(contact.phone.trim() || contact.whatsappNumber.trim());
  const hasAddressOrHours = Boolean(contact.address.trim() || contact.officeHours.trim());
  const hasAnyContactRow = hasEmail || hasPhoneOrWa || hasAddressOrHours;
  const hasSocial = Boolean(social.linkedin.trim() || social.instagram.trim());
  const hasMap = Boolean(contact.mapEmbedUrl.trim());

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email.';
    } else if (!EMAIL_RE.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Enter a valid phone number.';
    }
    if (isCompanyTraining) {
      if (!form.companyName.trim()) {
        nextErrors.companyName = 'Please enter your company name.';
      }
      if (!form.staffCount.trim()) {
        nextErrors.staffCount = 'Enter the approximate number of staff.';
      }
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please write a short message.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('loading');
    setSubmitError('');
    try {
      const { honeypot, ...payload } = form;
      await submitForm({
        formType: 'Website Contact Enquiry',
        payload,
        honeypot,
      });
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setSubmitError(err.message || 'Could not send your message. Please try again.');
    }
  }

  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl ? `${baseUrl}/` : '/' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Contact',
        item: baseUrl ? `${baseUrl}/contact` : '/contact',
      },
    ],
  };

  return (
    <div className="contact-page">
      <PageMeta
        title="Contact Ganesh"
        description="Write directly to Ganesh for statutory audit, tax compliance, internal control reviews, or LK Education Academy batch and corporate training enquiries."
        path="/contact"
        jsonLd={[breadcrumbSchema]}
      />

      {/* 1. INTRO (DARK) */}
      <section className="contact-intro section-light on-light" aria-labelledby="contact-page-heading">
        <div className="container hero-enter">
          <span className="hero-label">Contact</span>
          <h1 id="contact-page-heading" className="h1-title">
            Talk to Ganesh
          </h1>
          <p className="contact-intro__sub">
            Write directly for statutory audit, GST compliance, or LK Education Academy batch and
            staff training enquiries.
          </p>
        </div>
      </section>

      {/* 2. TWO COLUMNS (5fr / 7fr) (LIGHT before Dark Footer) */}
      <section className="contact-main section-light on-light" aria-label="Contact details and enquiry form">
        <div className="container contact-main__grid">
          <div className="contact-details-col">
            {hasAnyContactRow && (
              <Reveal className="contact-rows">
                {hasEmail && (
                  <div className="contact-row">
                    <span className="contact-row__icon">
                      <IconMail />
                    </span>
                    <div>
                      <p className="contact-row__label">Email</p>
                      <a href={`mailto:${contact.email}`} className="contact-row__value">
                        {contact.email}
                      </a>
                    </div>
                  </div>
                )}

                {hasPhoneOrWa && (
                  <div className="contact-row">
                    <span className="contact-row__icon">
                      <IconPhone />
                    </span>
                    <div>
                      <p className="contact-row__label">Phone / WhatsApp</p>
                      <div className="contact-row__links">
                        {contact.phone && (
                          <a
                            href={contact.phoneHref || `tel:${contact.phone}`}
                            className="contact-row__value"
                          >
                            {contact.phone}
                          </a>
                        )}
                        {contact.whatsappNumber && (
                          <a
                            href={`https://wa.me/${contact.whatsappNumber}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-underline"
                          >
                            <span>Chat on WhatsApp</span>
                            <span className="arrow-nudge">&rarr;</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {hasAddressOrHours && (
                  <div className="contact-row">
                    <span className="contact-row__icon">
                      <IconMapPin />
                    </span>
                    <div>
                      <p className="contact-row__label">Office address &amp; hours</p>
                      {contact.address && (
                        <p className="contact-row__value">
                          {contact.mapExternalUrl ? (
                            <a
                              href={contact.mapExternalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {contact.address}
                            </a>
                          ) : (
                            contact.address
                          )}
                        </p>
                      )}
                      {contact.officeHours && (
                        <p className="contact-row__hours">{contact.officeHours}</p>
                      )}
                    </div>
                  </div>
                )}
              </Reveal>
            )}

            {hasSocial && (
              <Reveal className="contact-socials">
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
              </Reveal>
            )}

            {hasMap && (
              <Reveal className="contact-inline-map">
                <iframe
                  title="Office map"
                  src={contact.mapEmbedUrl}
                  className="contact-inline-map__iframe"
                  loading="lazy"
                />
              </Reveal>
            )}

            <SectionImage name="contact-office" ratio="4 / 3" eager />

            {/* What happens next (3-step list) */}
            <Reveal className="contact-next">
              <h2 className="contact-next__heading">What happens next</h2>
              <ol className="contact-next__list">
                {content.contactNextSteps.map((step) => (
                  <li key={step.num} className="contact-next__item">
                    <span className="contact-next__num">{step.num}</span>
                    <div>
                      <h3 className="contact-next__title">{step.title}</h3>
                      <p className="contact-next__detail">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="contact-form-col">
            <div className="contact-card">
              <h2 className="contact-card__heading">Send an enquiry</h2>

              {status === 'success' ? (
                <div className="contact-success" role="status">
                  <h3 className="h3-title">Message sent</h3>
                  <p>
                    Thank you, {form.name}. Your enquiry under <strong>{form.audience}</strong> has
                    been received.
                  </p>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setStatus('idle');
                      setForm({
                        name: '',
                        email: '',
                        phone: '',
                        audience: AUDIENCE_OPTIONS[0],
                        companyName: '',
                        staffCount: '',
                        message: '',
                        honeypot: '',
                      });
                    }}
                  >
                    Send another enquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="contact-form">
                  <div className="hp-field" aria-hidden="true">
                    <label htmlFor="c-hp">Leave this empty</label>
                    <input
                      id="c-hp"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.honeypot}
                      onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="c-name">Full name</label>
                    <input
                      id="c-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'c-name-err' : undefined}
                    />
                    {errors.name && (
                      <p id="c-name-err" className="field-error" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="contact-field-pair">
                    <div className="contact-field">
                      <label htmlFor="c-email">Email</label>
                      <input
                        id="c-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'c-email-err' : undefined}
                      />
                      {errors.email && (
                        <p id="c-email-err" className="field-error" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="contact-field">
                      <label htmlFor="c-phone">Phone</label>
                      <input
                        id="c-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'c-phone-err' : undefined}
                      />
                      {errors.phone && (
                        <p id="c-phone-err" className="field-error" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="contact-field">
                    <label htmlFor="c-audience">I am a</label>
                    <select
                      id="c-audience"
                      name="audience"
                      value={form.audience}
                      onChange={(e) => setForm({ ...form, audience: e.target.value })}
                    >
                      {AUDIENCE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {isCompanyTraining && (
                    <div className="contact-field-pair">
                      <div className="contact-field">
                        <label htmlFor="c-company">Company name</label>
                        <input
                          id="c-company"
                          name="companyName"
                          type="text"
                          autoComplete="organization"
                          value={form.companyName}
                          onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                          aria-invalid={Boolean(errors.companyName)}
                          aria-describedby={errors.companyName ? 'c-company-err' : undefined}
                        />
                        {errors.companyName && (
                          <p id="c-company-err" className="field-error" role="alert">
                            {errors.companyName}
                          </p>
                        )}
                      </div>

                      <div className="contact-field">
                        <label htmlFor="c-staff">Number of staff</label>
                        <input
                          id="c-staff"
                          name="staffCount"
                          type="text"
                          inputMode="numeric"
                          value={form.staffCount}
                          onChange={(e) => setForm({ ...form, staffCount: e.target.value })}
                          aria-invalid={Boolean(errors.staffCount)}
                          aria-describedby={errors.staffCount ? 'c-staff-err' : undefined}
                        />
                        {errors.staffCount && (
                          <p id="c-staff-err" className="field-error" role="alert">
                            {errors.staffCount}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="contact-field">
                    <label htmlFor="c-message">Message</label>
                    <textarea
                      id="c-message"
                      name="message"
                      rows="5"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'c-message-err' : undefined}
                    />
                    {errors.message && (
                      <p id="c-message-err" className="field-error" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {status === 'error' && (
                    <p className="field-error" role="alert">
                      {submitError}
                    </p>
                  )}

                  <div className="contact-submit">
                    <Button
                      type="submit"
                      variant="primary"
                      className="contact-submit__btn"
                      disabled={status === 'loading'}
                    >
                      {status === 'loading' ? 'Sending...' : 'Send message'}
                    </Button>
                    {contact.replyTimeNote && (
                      <p className="contact-submit__note">{contact.replyTimeNote}</p>
                    )}
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
