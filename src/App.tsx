import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PracticeAreas } from './components/PracticeAreas';
import { DigitalFinanceBand } from './components/DigitalFinanceBand';
import { ProcessAndIndustries } from './components/ProcessAndIndustries';
import { PlanningDesk } from './components/PlanningDesk';
import { PricingSection } from './components/PricingSection';
import { AboutAndLeadership } from './components/AboutAndLeadership';
import { InsightsPreviewBand } from './components/InsightsPreviewBand';
import { InsightsHubPage } from './components/InsightsHubPage';
import { InsightArticlePage } from './components/InsightArticlePage';
import { AboutFirmPage } from './components/AboutFirmPage';
import { HowWeWorkPage } from './components/HowWeWorkPage';
import { ApiScopeDeskPage } from './components/ApiScopeDeskPage';
import { ContactPage } from './components/ContactPage';
import { ScopeCalculatorPage } from './components/ScopeCalculatorPage';
import { ContactAndFooter } from './components/ContactAndFooter';
import { FloatingQuickBar } from './components/FloatingQuickBar';
import { QuickSearchModal } from './components/QuickSearchModal';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import {
  findServicePageBySlug,
  getServicePathBySlug,
  parseServiceSlugFromPath,
} from './utils/serviceRouting';
import {
  findInsightBySlug,
  getInsightPathBySlug,
  INSIGHTS_ROUTE_ROOT,
  parseInsightsRoute,
} from './utils/insightsRouting';
import {
  type FirmPageId,
  type StandalonePageId,
  getFirmPagePath,
  getStandalonePagePath,
  parseFirmPageRoute,
  parseStandalonePageRoute,
} from './utils/firmRouting';

const DEFAULT_DOCUMENT_TITLE =
  'Dadwal & Associate | Accounting, UAE VAT, Corporate Tax & ERP Solutions — Dubai';

type ActiveRoute =
  | { view: 'home' }
  | { view: 'service'; slug: string }
  | { view: 'insights-hub' }
  | { view: 'insight-article'; slug: string }
  | { view: 'about' }
  | { view: 'how-we-work' }
  | { view: 'api-scope-desk' }
  | { view: 'contact' }
  | { view: 'scope-calculator' };

function resolveRouteFromPathname(pathname: string): ActiveRoute {
  const serviceSlug = parseServiceSlugFromPath(pathname);
  if (serviceSlug && findServicePageBySlug(serviceSlug)) {
    return { view: 'service', slug: serviceSlug };
  }

  const firmPage = parseFirmPageRoute(pathname);
  if (firmPage) {
    return { view: firmPage };
  }

  const standalonePage = parseStandalonePageRoute(pathname);
  if (standalonePage) {
    return { view: standalonePage };
  }

  const insightsMatch = parseInsightsRoute(pathname);
  if (insightsMatch?.type === 'hub') {
    return { view: 'insights-hub' };
  }
  if (insightsMatch?.type === 'article' && findInsightBySlug(insightsMatch.slug)) {
    return { view: 'insight-article', slug: insightsMatch.slug };
  }

  return { view: 'home' };
}

function readInitialRoute(): ActiveRoute {
  if (typeof window === 'undefined') return { view: 'home' };
  return resolveRouteFromPathname(window.location.pathname);
}

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');
  const [preselectedScopeNote, setPreselectedScopeNote] = useState('');
  const [activeRoute, setActiveRoute] = useState<ActiveRoute>(readInitialRoute);
  const [searchOpen, setSearchOpen] = useState(false);

  const activeServicePage =
    activeRoute.view === 'service' ? findServicePageBySlug(activeRoute.slug) : null;
  const activeInsightArticle =
    activeRoute.view === 'insight-article' ? findInsightBySlug(activeRoute.slug) : null;

  useEffect(() => {
    const onPopState = () => {
      setActiveRoute(resolveRouteFromPathname(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (activeServicePage) {
      document.title = `${activeServicePage.title} | Dadwal & Associate — Dubai, UAE`;
      setPreselectedService(activeServicePage.title);
    } else if (activeInsightArticle) {
      document.title = `${activeInsightArticle.title} | Insights — Dadwal & Associate`;
      setPreselectedService(activeInsightArticle.ctaServiceTitle);
    } else if (activeRoute.view === 'insights-hub') {
      document.title = 'UAE Accounting, Tax & E-Invoicing Insights | Dadwal & Associate';
    } else if (activeRoute.view === 'about') {
      document.title = 'About Dadwal & Associate | 15 Years Accounting & Tax Advisory — Dubai';
    } else if (activeRoute.view === 'how-we-work') {
      document.title = 'How We Work & UAE Industries | Dadwal & Associate — Dubai';
    } else if (activeRoute.view === 'api-scope-desk') {
      document.title = 'API Integration & UAE Compliance Scope Desk | Dadwal & Associate';
    } else if (activeRoute.view === 'contact') {
      document.title = 'Contact Dadwal & Associate | Dubai Accounting & Tax Advisory';
    } else if (activeRoute.view === 'scope-calculator') {
      document.title = 'Get a Quote — UAE Accounting & Tax Fees | Dadwal & Associate';
    } else {
      document.title = DEFAULT_DOCUMENT_TITLE;
    }
  }, [activeRoute.view, activeServicePage, activeInsightArticle]);

  const handleNavigateService = useCallback((slug: string) => {
    const target = findServicePageBySlug(slug);
    if (!target) return;
    const nextPath = getServicePathBySlug(target.slug);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ view: 'service', slug: target.slug }, '', nextPath);
    }
    setActiveRoute({ view: 'service', slug: target.slug });
    setPreselectedService(target.title);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleNavigateInsightsHub = useCallback(() => {
    if (window.location.pathname !== INSIGHTS_ROUTE_ROOT) {
      window.history.pushState({ view: 'insights-hub' }, '', INSIGHTS_ROUTE_ROOT);
    }
    setActiveRoute({ view: 'insights-hub' });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleNavigateFirmPage = useCallback(
    (id: FirmPageId) => {
      if (id === 'insights') {
        handleNavigateInsightsHub();
        return;
      }
      const nextPath = getFirmPagePath(id);
      if (window.location.pathname !== nextPath) {
        window.history.pushState({ view: id }, '', nextPath);
      }
      setActiveRoute({ view: id });
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [handleNavigateInsightsHub]
  );

  const handleNavigateInsightArticle = useCallback((slug: string) => {
    const target = findInsightBySlug(slug);
    if (!target) return;
    const nextPath = getInsightPathBySlug(target.slug);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ view: 'insight-article', slug: target.slug }, '', nextPath);
    }
    setActiveRoute({ view: 'insight-article', slug: target.slug });
    setPreselectedService(target.ctaServiceTitle);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleNavigateHome = useCallback((sectionHash?: string) => {
    if (window.location.pathname !== '/') {
      window.history.pushState({ view: 'home' }, '', '/');
    }
    setActiveRoute({ view: 'home' });

    if (sectionHash && sectionHash.startsWith('#')) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          document.querySelector(sectionHash)?.scrollIntoView({ behavior: 'smooth' });
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNavigateStandalonePage = useCallback((id: StandalonePageId) => {
    const nextPath = getStandalonePagePath(id);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ view: id }, '', nextPath);
    }
    setActiveRoute({ view: id });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleRequestProposalFromCalculator = useCallback(
    (serviceTitle: string, scopeNote: string) => {
      setPreselectedService(serviceTitle);
      setPreselectedScopeNote(scopeNote);
      handleNavigateStandalonePage('contact');
    },
    [handleNavigateStandalonePage]
  );

  const handleSelectConsultation = useCallback(
    (serviceTitle?: string) => {
      if (serviceTitle) {
        setPreselectedService(serviceTitle);
      }
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        handleNavigateStandalonePage('contact');
      }
    },
    [handleNavigateStandalonePage]
  );

  const isFirmPageActive =
    activeRoute.view === 'about' ||
    activeRoute.view === 'how-we-work' ||
    activeRoute.view === 'api-scope-desk' ||
    activeRoute.view === 'insights-hub' ||
    activeRoute.view === 'insight-article';

  const activeStandalonePage: StandalonePageId | null =
    activeRoute.view === 'contact' || activeRoute.view === 'scope-calculator'
      ? activeRoute.view
      : null;

  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#071D3B]">
      <Header
        activeServiceSlug={activeServicePage?.slug ?? null}
        activeCategoryLabel={activeServicePage?.category ?? null}
        isFirmPageActive={isFirmPageActive}
        activeStandalonePage={activeStandalonePage}
        onNavigateHome={handleNavigateHome}
        onNavigateService={handleNavigateService}
        onNavigateFirmPage={handleNavigateFirmPage}
        onNavigateStandalonePage={handleNavigateStandalonePage}
        onSelectConsultation={handleSelectConsultation}
        onOpenQuickSearch={() => setSearchOpen(true)}
      />

      <main>
        {activeServicePage ? (
          <ServiceDetailPage
            page={activeServicePage}
            onNavigateHome={handleNavigateHome}
            onNavigateService={handleNavigateService}
            onNavigateInsightArticle={handleNavigateInsightArticle}
            onSelectConsultation={handleSelectConsultation}
          />
        ) : activeRoute.view === 'about' ? (
          <AboutFirmPage
            onNavigateHome={handleNavigateHome}
            onNavigateFirmPage={handleNavigateFirmPage}
            onSelectConsultation={handleSelectConsultation}
          />
        ) : activeRoute.view === 'how-we-work' ? (
          <HowWeWorkPage
            onNavigateHome={handleNavigateHome}
            onNavigateFirmPage={handleNavigateFirmPage}
            onNavigateService={handleNavigateService}
            onSelectConsultation={handleSelectConsultation}
          />
        ) : activeRoute.view === 'api-scope-desk' ? (
          <ApiScopeDeskPage
            onNavigateHome={handleNavigateHome}
            onNavigateFirmPage={handleNavigateFirmPage}
            onNavigateService={handleNavigateService}
            onNavigateInsightArticle={handleNavigateInsightArticle}
            onSelectConsultation={handleSelectConsultation}
          />
        ) : activeRoute.view === 'contact' ? (
          <ContactPage
            preselectedService={preselectedService}
            preselectedNote={preselectedScopeNote}
            onNavigateHome={handleNavigateHome}
            onNavigateScopeCalculator={() => handleNavigateStandalonePage('scope-calculator')}
          />
        ) : activeRoute.view === 'scope-calculator' ? (
          <ScopeCalculatorPage
            onNavigateHome={handleNavigateHome}
            onNavigateFirmPage={handleNavigateFirmPage}
            onRequestProposal={handleRequestProposalFromCalculator}
          />
        ) : activeInsightArticle ? (
          <InsightArticlePage
            article={activeInsightArticle}
            onNavigateHome={handleNavigateHome}
            onNavigateInsightsHub={handleNavigateInsightsHub}
            onNavigateInsightArticle={handleNavigateInsightArticle}
            onNavigateService={handleNavigateService}
            onSelectConsultation={handleSelectConsultation}
          />
        ) : activeRoute.view === 'insights-hub' ? (
          <InsightsHubPage
            onNavigateHome={handleNavigateHome}
            onNavigateFirmPage={handleNavigateFirmPage}
            onNavigateArticle={handleNavigateInsightArticle}
            onSelectConsultation={handleSelectConsultation}
          />
        ) : (
          <>
            <Hero
              onSelectConsultation={handleSelectConsultation}
              onNavigateService={handleNavigateService}
            />
            <PracticeAreas
              onSelectConsultation={handleSelectConsultation}
              onNavigateService={handleNavigateService}
            />
            <DigitalFinanceBand onSelectConsultation={handleSelectConsultation} />
            <ProcessAndIndustries onSelectConsultation={handleSelectConsultation} />
            <PlanningDesk onSelectConsultation={handleSelectConsultation} />
            <PricingSection onSelectConsultation={handleSelectConsultation} />
            <AboutAndLeadership />
            <InsightsPreviewBand
              onNavigateInsightsHub={handleNavigateInsightsHub}
              onNavigateInsightArticle={handleNavigateInsightArticle}
            />
          </>
        )}
      </main>

      <ContactAndFooter
        preselectedService={preselectedService}
        onNavigateService={handleNavigateService}
        onNavigateInsightsHub={handleNavigateInsightsHub}
        onNavigateInsightArticle={handleNavigateInsightArticle}
        hideGeneralFaqs={activeRoute.view !== 'home'}
        hideContactStudio={
          activeRoute.view === 'contact' || activeRoute.view === 'scope-calculator'
        }
      />
      <FloatingQuickBar onSelectConsultation={handleSelectConsultation} />
      <QuickSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigateService={handleNavigateService}
        onNavigateInsight={handleNavigateInsightArticle}
      />
    </div>
  );
}
