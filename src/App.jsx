import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { MobileBar } from './components/MobileBar';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Academy } from './pages/Academy';
import { Resources } from './pages/Resources';
import { AuditCheck } from './pages/AuditCheck';
import { Activities } from './pages/Activities';
import { Testimonials } from './pages/Testimonials';
import { Insights } from './pages/Insights';
import { ArticlePage } from './pages/ArticlePage';
import { Clientele } from './pages/Clientele';
import { Contact } from './pages/Contact';
import { NotFoundPage, PrivacyPage, TermsPage } from './pages/LegalPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <ScrollToTop />
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/academy" element={<Academy />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/audit-check" element={<AuditCheck />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/:slug" element={<ArticlePage />} />
          <Route path="/clientele" element={<Clientele />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBar />
    </div>
  );
}
