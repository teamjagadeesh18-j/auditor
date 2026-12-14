import { useState } from 'react';
import { Link } from 'react-router-dom';
import { content } from '../data/content';
import { siteConfig } from '../data/siteConfig';
import { Button } from '../components/Button';
import { PageMeta } from '../components/PageMeta';
import './AuditCheck.css';

export function AuditCheck() {
  const { questions, tiers, disclaimer } = content.auditSelfCheck;
  const [answers, setAnswers] = useState(() => Array(questions.length).fill(null));

  const answeredCount = answers.filter((a) => a !== null).length;
  const yesCount = answers.filter((a) => a === true).length;
  const allAnswered = answeredCount === questions.length;

  let tier = tiers.low;
  if (yesCount >= 8) {
    tier = tiers.high;
  } else if (yesCount >= 5) {
    tier = tiers.mid;
  }

  function setAnswer(index, value) {
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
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
        name: 'Resources',
        item: baseUrl ? `${baseUrl}/resources` : '/resources',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Audit Readiness Self-Check',
        item: baseUrl ? `${baseUrl}/resources/audit-check` : '/resources/audit-check',
      },
    ],
  };

  return (
    <div className="audit-check-page">
      <PageMeta
        title="Audit Readiness Self-Check"
        description="A 10-question general self-check to assess whether your books, reconciliations, and vouchers are prepared for year-end review."
        path="/resources/audit-check"
        jsonLd={[breadcrumbSchema]}
      />

      <section className="audit-check-intro section-light on-light" aria-labelledby="audit-check-heading">
        <div className="audit-check-shell hero-enter">
          <Link to="/resources" className="audit-check-back">
            &larr; Back to resources
          </Link>
          <span className="hero-label">Self-Check</span>
          <h1 id="audit-check-heading" className="h1-title">
            Audit readiness self-check
          </h1>
          <p className="audit-check-intro__sub">
            Answer Yes or No for each routine accounting habit below to see how prepared your books
            are before year-end.
          </p>
          <p className="audit-check-disclaimer">{disclaimer}</p>
        </div>
      </section>

      <section className="section-pad section-light on-light" aria-label="Ten audit readiness questions">
        <div className="audit-check-shell">
          <ol className="audit-q-list">
            {questions.map((question, idx) => {
              const current = answers[idx];
              return (
                <li key={question} className="audit-q-row">
                  <div className="audit-q-row__text">
                    <span className="audit-q-row__num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="audit-q-row__question">{question}</p>
                  </div>

                  <div
                    className="audit-q-row__btns"
                    role="group"
                    aria-label={`Question ${idx + 1}`}
                  >
                    <button
                      type="button"
                      aria-pressed={current === true}
                      className={`audit-q-btn ${current === true ? 'is-yes' : ''}`}
                      onClick={() => setAnswer(idx, true)}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      aria-pressed={current === false}
                      className={`audit-q-btn ${current === false ? 'is-no' : ''}`}
                      onClick={() => setAnswer(idx, false)}
                    >
                      No
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="audit-result-box" role="status" aria-live="polite">
            {!allAnswered ? (
              <div className="audit-result-box__progress">
                <p className="audit-result-box__count">
                  Answered {answeredCount} of {questions.length} questions
                </p>
                <p className="audit-result-box__hint">
                  Complete all ten questions to view your readiness summary.
                </p>
              </div>
            ) : (
              <div className="audit-result-box__done">
                <p className="audit-result-box__score">
                  Score: {yesCount} / {questions.length} Yes
                </p>
                <h2 className="h2-title audit-result-box__tier">{tier.title}</h2>
                <p className="audit-result-box__summary">{tier.summary}</p>
                <p className="audit-check-disclaimer">{disclaimer}</p>

                <div className="audit-result-box__actions">
                  <Button to="/contact?service=Pre-Audit%20Readiness%20Review" variant="primary">
                    Book a consultation
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => setAnswers(Array(questions.length).fill(null))}
                  >
                    Reset answers
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

