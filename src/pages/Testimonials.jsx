import { Navigate } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { Button } from '../components/Button';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import './Testimonials.css';

export function Testimonials() {
  const allItems = [
    ...siteConfig.testimonials.clients.map((c) => ({ ...c, group: 'Client' })),
    ...siteConfig.testimonials.students.map((s) => ({ ...s, group: 'Student' })),
  ];

  if (allItems.length === 0) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="testimonials-page">
      <PageMeta
        title="Client & Student Testimonials"
        description="Verified feedback from audit clients and LK Education Academy cohorts."
        path="/testimonials"
      />

      <section className="testimonials-intro" aria-labelledby="testimonials-heading">
        <div className="container hero-enter">
          <span className="section-label">Testimonials</span>
          <h1 id="testimonials-heading" className="h1-title">
            Feedback from practice and the <span className="accent-word">classroom.</span>
          </h1>
        </div>
      </section>

      <section className="section-pad" aria-label="Testimonials list">
        <div className="container testimonials-grid">
          {allItems.map((item, idx) => (
            <Reveal key={idx} delay={(idx % 2) * 0.06} className="testimonial-card">
              <blockquote className="testimonial-card__quote">“{item.quote}”</blockquote>
              <div className="testimonial-card__meta">
                <p className="testimonial-card__name">{item.name}</p>
                {item.role && <p className="testimonial-card__role">{item.role}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad bg-off-white testimonials-cta">
        <div className="container testimonials-cta__inner">
          <div>
            <h2 className="h2-title">Discuss an engagement or batch</h2>
            <p className="testimonials-cta__sub">
              Write directly to enquire about statutory audit, GST compliance, or LK Education
              Academy courses.
            </p>
          </div>
          <Button to="/contact" variant="primary">
            Book a consultation
          </Button>
        </div>
      </section>
    </div>
  );
}
