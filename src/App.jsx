import { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { MobileBar } from './components/MobileBar';

const Home = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })));
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Services = lazy(() => import('./pages/Services').then((m) => ({ default: m.Services })));
const Academy = lazy(() => import('./pages/Academy').then((m) => ({ default: m.Academy })));
const Resources = lazy(() => import('./pages/Resources').then((m) => ({ default: m.Resources })));
const AuditCheck = lazy(() =>
  import('./pages/AuditCheck').then((m) => ({ default: m.AuditCheck }))
);
const Activities = lazy(() =>
  import('./pages/Activities').then((m) => ({ default: m.Activities }))
);
const Testimonials = lazy(() =>
  import('./pages/Testimonials').then((m) => ({ default: m.Testimonials }))
);
const Insights = lazy(() => import('./pages/Insights').then((m) => ({ default: m.Insights })));
const ArticlePage = lazy(() =>
  import('./pages/ArticlePage').then((m) => ({ default: m.ArticlePage }))
);
const Clientele = lazy(() => import('./pages/Clientele').then((m) => ({ default: m.Clientele })));
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const HeroLab = lazy(() => import('./pages/HeroLab').then((m) => ({ default: m.HeroLab })));
const HeroPreview = lazy(() =>
  import('./pages/HeroPreview').then((m) => ({ default: m.HeroPreview }))
);
const ContrastGuard = import.meta.env.DEV
  ? lazy(() => import('./components/ContrastGuard').then((m) => ({ default: m.ContrastGuard })))
  : () => null;
const PrivacyPage = lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.TermsPage })));
const NotFoundPage = lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.NotFoundPage }))
);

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

function RouteFallback() {
  return (
    <div className="container route-loading" role="status" aria-live="polite">
      Loading page…
    </div>
  );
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
        <Suspense fallback={<RouteFallback />}>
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
            <Route path="/hero-lab" element={<HeroLab />} />
            <Route path="/hero-preview" element={<HeroPreview />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBar />
      {import.meta.env.DEV && (
        <Suspense fallback={null}>
          <ContrastGuard />
        </Suspense>
      )}
    </div>
  );
}
