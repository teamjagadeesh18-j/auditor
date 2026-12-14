import { siteConfig } from '../data/siteConfig';
import { Button } from '../components/Button';
import { PageMeta } from '../components/PageMeta';
import './LegalPage.css';

export function PrivacyPage() {
  const email = siteConfig.contact.email.trim();

  return (
    <section className="section-pad legal-page section-light on-light">
      <PageMeta
        title="Privacy Policy"
        description="How Ganesh and LK Education Academy collect, use, and protect information submitted through this website."
        path="/privacy"
      />
      <div className="legal-shell hero-enter">
        <span className="section-label">Privacy</span>
        <h1 className="h1-title">Privacy Policy</h1>

        <div className="legal-body">
          <p>
            This policy explains how Ganesh’s audit and advisory practice and LK Education Academy
            handle personal information shared through this website.
          </p>

          <h2>1. Information you submit</h2>
          <p>
            When you complete an enquiry or newsletter form on this site, we collect only the
            details you choose to enter—such as your name, email address, phone number, company
            name, and message.
          </p>

          <h2>2. How we use that information</h2>
          <p>
            Submitted details are used solely to respond to your consultation request, share
            requested LK Education Academy batch or workshop details, or send the monthly compliance
            notes if you explicitly subscribed. We do not sell, rent, or trade contact lists to
            third parties.
          </p>

          <h2>3. Confidentiality of client records</h2>
          <p>
            Please do not attach confidential tax filings, bank statements, or primary accounting
            records to a general website enquiry form. Once an engagement is agreed, working papers
            and documents are exchanged only through direct, agreed channels.
          </p>

          <h2>4. Form processing and storage</h2>
          <p>
            Enquiries submitted through our forms are transmitted over encrypted HTTPS to our
            configured form inbox or email client and retained only as long as needed to handle
            your request.
          </p>

          <h2>5. Requesting deletion or updates</h2>
          <p>
            You may ask us to update or delete your contact details at any time by writing via our
            contact page{email ? ` or emailing ${email}` : ''}.
          </p>
        </div>
      </div>
    </section>
  );
}

export function TermsPage() {
  return (
    <section className="section-pad legal-page section-light on-light">
      <PageMeta
        title="Terms of Service"
        description="Terms governing the use of this website, general compliance notes, and LK Education Academy enquiries."
        path="/terms"
      />
      <div className="legal-shell hero-enter">
        <span className="section-label">Terms</span>
        <h1 className="h1-title">Terms of Service</h1>

        <div className="legal-body">
          <p>
            By accessing this website, you agree to the plain terms set out below regarding general
            information, enquiries, and training programmes.
          </p>

          <h2>1. General information, not professional advice</h2>
          <p>
            Articles, checklists, and the audit readiness self-check published on this website are
            provided for general awareness only. Tax, GST, and corporate compliance rules change
            regularly and depend on your specific facts; nothing on this website constitutes a
            formal audit opinion, tax advice, or legal representation.
          </p>

          <h2>2. No engagement formed by website message</h2>
          <p>
            Sending an enquiry through a form, email link, or WhatsApp link does not by itself
            create an auditor–client engagement. Professional engagements begin only after conflict
            checks, scope confirmation, and a formal written engagement letter.
          </p>

          <h2>3. LK Education Academy programmes</h2>
          <p>
            Course outlines, durations, and delivery modes listed for LK Education Academy describe
            typical cohorts. Specific batch schedules, fees, and seat availability are confirmed
            directly with applicants prior to enrolment.
          </p>

          <h2>4. Intellectual property</h2>
          <p>
            Original text, checklists, and course descriptions on this website belong to Ganesh and
            LK Education Academy. You may print or download checklists for internal business or
            study use, but may not republish them commercially without permission.
          </p>
        </div>
      </div>
    </section>
  );
}

export function NotFoundPage() {
  return (
    <section className="section-pad legal-page section-light on-light">
      <PageMeta
        title="Page not found"
        description="The requested page could not be found."
        path="/404"
      />
      <div className="legal-shell hero-enter">
        <span className="section-label">404</span>
        <h1 className="h1-title">
          Page not <span className="accent-word">found.</span>
        </h1>
        <p className="legal-notfound-sub">
          The link you followed may be outdated or the page may have moved. Use one of the links
          below to continue.
        </p>
        <div className="legal-actions">
          <Button to="/" variant="primary">
            Return home
          </Button>
          <Button to="/services" variant="secondary">
            View services
          </Button>
          <Button to="/contact" variant="secondary">
            Contact Ganesh
          </Button>
        </div>
      </div>
    </section>
  );
}
