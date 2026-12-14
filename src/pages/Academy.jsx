import { useState } from 'react';
import { content } from '../data/content';
import { siteConfig } from '../data/siteConfig';
import { hasIllustration } from '../data/illustrations';
import { getAssetGallery, getAssetImage } from '../utils/assetImages';
import { submitForm } from '../utils/submitForm';
import { Button } from '../components/Button';
import { ImageSlot } from '../components/ImageSlot';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { SectionImage } from '../components/SectionImage';
import './Academy.css';

const TRACK_ART = {
  college: { name: 'academy-college', side: 'left' },
  corporate: { name: 'academy-corporate', side: 'right' },
};

const AUDIENCE_OPTIONS = [
  'Professional student',
  'College student',
  'Company staff training',
];

const TRACK_TO_AUDIENCE = {
  professional: 'Professional student',
  college: 'College student',
  corporate: 'Company staff training',
};

export function Academy() {
  const { academy } = content;
  const nextBatchDate = siteConfig.academyBatch.nextBatchDate.trim();
  const hasHeroArt = hasIllustration('home-academy');
  const hasHeroRight = Boolean(nextBatchDate || hasHeroArt);
  const galleryPhotos = getAssetGallery('academy-gallery-');

  const [openFaq, setOpenFaq] = useState(0);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    audience: AUDIENCE_OPTIONS[0],
    companyName: '',
    staffCount: '',
    topic: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [submitError, setSubmitError] = useState('');

  const isCorporate = form.audience === 'Company staff training';

  const studentStories = [
    ...content.academy.results,
    ...siteConfig.testimonials.students,
  ];

  function selectTrackAndScroll(trackId) {
    const mapped = TRACK_TO_AUDIENCE[trackId] || AUDIENCE_OPTIONS[0];
    setStatus('idle');
    setForm((prev) => ({ ...prev, audience: mapped }));
    const target = document.getElementById('academy-enquiry');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Enter a valid phone number.';
    }
    if (isCorporate) {
      if (!form.companyName.trim()) {
        nextErrors.companyName = 'Please enter your company name.';
      }
      if (!form.staffCount.trim()) {
        nextErrors.staffCount = 'Enter the approximate number of staff.';
      }
      if (!form.topic.trim()) {
        nextErrors.topic = 'Specify the training topic needed.';
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('loading');
    setSubmitError('');
    try {
      const { honeypot, ...payload } = form;
      await submitForm({
        formType: 'LK Education Academy Enquiry',
        payload,
        honeypot,
      });
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setSubmitError(err.message || 'Could not submit your enquiry. Please try again.');
    }
  }

  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const courseSchemas = academy.tracks.map((track) => ({
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `LK Education Academy — ${track.title}`,
    description: track.whoFor,
    provider: {
      '@type': 'Organization',
      name: 'LK Education Academy',
    },
  }));

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl ? `${baseUrl}/` : '/' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'LK Education Academy',
        item: baseUrl ? `${baseUrl}/academy` : '/academy',
      },
    ],
  };

  return (
    <div className="academy-page">
      <PageMeta
        title="LK Education Academy — Practical Accounting & Staff Training"
        description="Hands-on accounting, Tally Prime, GST compliance, and audit working-paper training for professional students, college learners, and company finance staff."
        path="/academy"
        jsonLd={[...courseSchemas, breadcrumbSchema]}
      />

      {/* 1. HERO + CONDITIONAL NEXT-BATCH CARD / ILLUSTRATION (DARK) */}
      <section className="acad-hero section-light on-light" aria-labelledby="acad-page-heading">
        <div className={`container ${hasHeroRight ? 'grid-12 acad-hero__grid' : ''}`}>
          <div className="acad-hero__left hero-enter">
            <span className="hero-label">LK Education Academy</span>
            <h1 id="acad-page-heading" className="h1-title acad-hero__title">
              Practical accounting training built for real desks
            </h1>
            <p className="acad-hero__sub">
              Founded by Ganesh to connect university accounting theory with live vouchers, Tally
              Prime, GST matching, and audit working papers.
            </p>
            <div className="acad-hero__actions">
              <Button href="#track-professional" variant="copper">
                Explore three tracks
              </Button>
              <Button href="#academy-enquiry" variant="secondary">
                Enquire about a batch
              </Button>
            </div>
          </div>

          {hasHeroRight && (
            <div className="acad-hero__right hero-enter hero-enter--d1">
              {hasHeroArt && <SectionImage name="home-academy" bleed="right" eager />}

              {nextBatchDate && (
                <div className="acad-batch-card">
                  <p className="acad-batch-card__label">Upcoming cohort</p>
                  <p className="acad-batch-card__date">{nextBatchDate}</p>
                  <p className="acad-batch-card__note">
                    Classroom and live online options available.
                  </p>
                  <Button href="#academy-enquiry" variant="copper">
                    Reserve a seat
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 2. THREE TRACK SECTIONS (Alternating Light / Dark / Light with varied layouts) */}
      {academy.tracks.map((track, idx) => {
        const feeValue = siteConfig.academyBatch[track.feeKey]?.trim();
        const trackArt = TRACK_ART[track.id];
        const showTrackArt = Boolean(trackArt && hasIllustration(trackArt.name));
        const isDarkTrack = idx === 1;
        const metaParts = [track.duration, track.mode, feeValue].filter(Boolean);

        return (
          <section
            key={track.id}
            id={`track-${track.id}`}
            className={`section-pad acad-track-band ${
              isDarkTrack ? 'section-dark on-dark' : 'section-light on-light'
            }`}
            aria-labelledby={`track-heading-${track.id}`}
          >
            <div className="container">
              <Reveal
                className={`acad-track-section ${
                  showTrackArt
                    ? `acad-track-section--has-art acad-track-section--img-${trackArt.side}`
                    : ''
                }`}
              >
                <div className="acad-track-section__left">
                  <h2 id={`track-heading-${track.id}`} className="h2-title">
                    {track.title}
                  </h2>
                  <p className="acad-track-inline-meta">{metaParts.join(' · ')}</p>
                  <p className="acad-track-section__who">{track.whoFor}</p>

                  {showTrackArt && (
                    <div className="acad-track-section__topics-plain">
                      <h3 className="acad-track-section__subhead">What is covered</h3>
                      <ul className="acad-topics-list">
                        {track.topics.map((topic) => (
                          <li key={topic} className="acad-topics-list__item">
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="acad-track-section__cta">
                    <Button
                      variant="copper"
                      onClick={() => selectTrackAndScroll(track.id)}
                    >
                      Enquire about {track.title.toLowerCase()}
                    </Button>
                  </div>
                </div>

                {showTrackArt ? (
                  <div className="acad-track-section__art">
                    <SectionImage name={trackArt.name} bleed={trackArt.side} />
                  </div>
                ) : (
                  <div className="acad-track-section__right-plain">
                    <h3 className="acad-track-section__subhead">What is covered</h3>
                    <ul className="acad-topics-list">
                      {track.topics.map((topic) => (
                        <li key={topic} className="acad-topics-list__item">
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Reveal>
            </div>
          </section>
        );
      })}

      {/* 3. FACULTY (Rendered ONLY if siteConfig.faculty has entries) */}
      {siteConfig.faculty.length > 0 && (
        <section className="section-pad bg-off-white acad-faculty" aria-labelledby="faculty-heading">
          <div className="container">
            <Reveal>
              <span className="section-label">Faculty</span>
              <h2 id="faculty-heading" className="h2-title">
                Practitioners who teach
              </h2>
            </Reveal>

            <div className="acad-faculty__grid">
              {siteConfig.faculty.map((member, idx) => {
                const photoSrc = member.photoKey ? getAssetImage(member.photoKey) : '';
                return (
                  <Reveal key={member.name} delay={idx * 0.06} className="acad-card">
                    {photoSrc && (
                      <ImageSlot
                        src={photoSrc}
                        alt={member.name}
                        ratio="4 / 5"
                        className="acad-faculty__photo"
                      />
                    )}
                    {member.experience && (
                      <p className="acad-faculty__exp">{member.experience}</p>
                    )}
                    <h3 className="h3-title">{member.name}</h3>
                    {member.role && <p className="acad-faculty__role">{member.role}</p>}
                    {member.bio && <p className="acad-card__desc">{member.bio}</p>}
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 4. RESULTS & STUDENT STORIES (Rendered ONLY if filled) */}
      {studentStories.length > 0 && (
        <section className="section-pad acad-stories" aria-labelledby="stories-heading">
          <div className="container">
            <Reveal>
              <span className="section-label">Student Outcomes</span>
              <h2 id="stories-heading" className="h2-title">
                From the classroom to the accounts desk
              </h2>
            </Reveal>

            <div className="acad-stories__grid">
              {studentStories.map((story, idx) => (
                <Reveal key={idx} delay={idx * 0.06} className="acad-card">
                  <blockquote className="acad-story__quote">“{story.quote}”</blockquote>
                  <p className="acad-story__name">{story.name}</p>
                  {story.role && <p className="acad-faculty__role">{story.role}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. PHOTO GALLERY (Rendered automatically when academy-gallery-* files exist) */}
      {galleryPhotos.length > 0 && (
        <section className="section-pad bg-off-white acad-gallery" aria-label="Classroom photos">
          <div className="container">
            <div className="acad-gallery__grid">
              {galleryPhotos.map((photo, idx) => (
                <Reveal key={photo.src} delay={idx * 0.06}>
                  <ImageSlot src={photo.src} alt={photo.alt} ratio="3 / 2" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. ACADEMY FAQ (DARK) */}
      <section className="section-pad section-light on-light acad-faq" aria-labelledby="acad-faq-heading">
        <div className="container grid-12">
          <Reveal className="acad-faq__left">
            <span className="section-label">Questions</span>
            <h2 id="acad-faq-heading" className="h2-title">
              Academy questions
            </h2>
          </Reveal>

          <div className="acad-faq__right">
            <div className="faq-list">
              {academy.faq.map((item, idx) => {
                const isOpen = openFaq === idx;
                const panelId = `acad-faq-panel-${idx}`;
                const triggerId = `acad-faq-trigger-${idx}`;
                return (
                  <Reveal
                    key={item.question}
                    delay={idx * 0.06}
                    className={`faq-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      id={triggerId}
                      type="button"
                      className="faq-item__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span className="faq-item__title">{item.question}</span>
                      <span className="faq-item__icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="faq-item__panel"
                    >
                      <div className="faq-item__panel-inner">
                        <p className="faq-item__detail">{item.answer}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. ENQUIRY FORM (LIGHT before Dark Footer) */}
      <section
        id="academy-enquiry"
        className="section-pad section-light on-light acad-enquiry"
        aria-labelledby="acad-enquiry-heading"
      >
        <div className="container grid-12 acad-enquiry__grid">
          <Reveal className="acad-enquiry__left">
            <span className="section-label">Enquire</span>
            <h2 id="acad-enquiry-heading" className="h2-title">
              Ask about batch dates or staff workshops
            </h2>
            <p className="acad-enquiry__desc">
              Choose your track below. For corporate training, share your approximate staff count
              and preferred topics.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="acad-enquiry__right">
            <div className="acad-form-card">
              {status === 'success' ? (
                <div className="acad-form-success" role="status">
                  <h3 className="h3-title">Enquiry sent</h3>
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
                        phone: '',
                        email: '',
                        audience: AUDIENCE_OPTIONS[0],
                        companyName: '',
                        staffCount: '',
                        topic: '',
                        honeypot: '',
                      });
                    }}
                  >
                    Send another enquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="acad-form">
                  <div className="hp-field" aria-hidden="true">
                    <label htmlFor="acad-hp">Leave this empty</label>
                    <input
                      id="acad-hp"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.honeypot}
                      onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                    />
                  </div>

                  <div className="acad-form__pair">
                    <div>
                      <label htmlFor="acad-name">Full name</label>
                      <input
                        id="acad-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'acad-name-err' : undefined}
                      />
                      {errors.name && (
                        <p id="acad-name-err" className="field-error" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="acad-phone">Phone</label>
                      <input
                        id="acad-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'acad-phone-err' : undefined}
                      />
                      {errors.phone && (
                        <p id="acad-phone-err" className="field-error" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="acad-email">Email (optional)</label>
                    <input
                      id="acad-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>

                  <div>
                    <label htmlFor="acad-audience">I am a</label>
                    <select
                      id="acad-audience"
                      value={form.audience}
                      onChange={(e) => setForm({ ...form, audience: e.target.value })}
                    >
                      {AUDIENCE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {isCorporate && (
                    <>
                      <div className="acad-form__pair">
                        <div>
                          <label htmlFor="acad-company">Company name</label>
                          <input
                            id="acad-company"
                            type="text"
                            autoComplete="organization"
                            value={form.companyName}
                            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                            aria-invalid={Boolean(errors.companyName)}
                            aria-describedby={errors.companyName ? 'acad-company-err' : undefined}
                          />
                          {errors.companyName && (
                            <p id="acad-company-err" className="field-error" role="alert">
                              {errors.companyName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="acad-staff">Number of staff</label>
                          <input
                            id="acad-staff"
                            type="text"
                            inputMode="numeric"
                            value={form.staffCount}
                            onChange={(e) => setForm({ ...form, staffCount: e.target.value })}
                            aria-invalid={Boolean(errors.staffCount)}
                            aria-describedby={errors.staffCount ? 'acad-staff-err' : undefined}
                          />
                          {errors.staffCount && (
                            <p id="acad-staff-err" className="field-error" role="alert">
                              {errors.staffCount}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="acad-topic">Topics needed</label>
                        <input
                          id="acad-topic"
                          type="text"
                          value={form.topic}
                          onChange={(e) => setForm({ ...form, topic: e.target.value })}
                          aria-invalid={Boolean(errors.topic)}
                          aria-describedby={errors.topic ? 'acad-topic-err' : undefined}
                        />
                        {errors.topic && (
                          <p id="acad-topic-err" className="field-error" role="alert">
                            {errors.topic}
                          </p>
                        )}
                      </div>
                    </>
                  )}

                  {status === 'error' && (
                    <p className="field-error" role="alert">
                      {submitError}
                    </p>
                  )}

                  <div>
                    <Button
                      type="submit"
                      variant="primary"
                      className="acad-form__submit"
                      disabled={status === 'loading'}
                    >
                      {status === 'loading' ? 'Sending...' : 'Send enquiry'}
                    </Button>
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
