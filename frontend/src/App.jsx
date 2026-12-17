import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import PageLoader from './components/PageLoader';
import { ROUTE_META } from './routesMeta';
import './App.css';

// Page Imports
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Products from './pages/Products';
import Technologies from './pages/Technologies';
import Industries from './pages/Industries';
import Team from './pages/Team';
import Careers from './pages/Careers';
import Contact from './pages/Contact';

const VALID_PAGES = new Set(Object.keys(ROUTE_META));

const getRoutePath = (pageId) => ROUTE_META[pageId]?.path || '/';

const getPageFromLocation = () => {
  if (typeof window === 'undefined') return 'home';
  const cleanPath = window.location.pathname.replace(/\/+$/, '').replace(/^\//, '').toLowerCase();
  if (VALID_PAGES.has(cleanPath)) return cleanPath;

  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (VALID_PAGES.has(hash)) return hash;

  return 'home';
};

function syncDocumentHead(pageId) {
  if (typeof document === 'undefined') return;
  const meta = ROUTE_META[pageId] || ROUTE_META.home;
  document.title = meta.title;

  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) {
    descEl.setAttribute('content', meta.description);
  }

  let canonicalEl = document.querySelector('link[rel="canonical"]');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', meta.canonical);
}

export default function App({ initialPage }) {
  const [currentPage, setCurrentPage] = useState(() => initialPage || getPageFromLocation());
  const [showExitModal, setShowExitModal] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [scrollTarget, setScrollTarget] = useState(null);

  const currentPageRef = useRef(currentPage);
  const isExitingRef = useRef(false);
  const gestureArmedRef = useRef(false);

  // Enable landing loader synchronously before first paint without causing SSR hydration mismatch
  const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
  useIsomorphicLayoutEffect(() => {
    setShowLoader(true);
  }, []);

  useEffect(() => {
    currentPageRef.current = currentPage;
    syncDocumentHead(currentPage);
  }, [currentPage]);

  // Lock body scroll while opening loader is visible
  useEffect(() => {
    if (!showLoader) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showLoader]);

  // Initialize history root + guard entries so Back from any subpage returns to Home (/),
  // and Back from Home triggers the exit confirmation popup.
  useEffect(() => {
    const startPage = getPageFromLocation();

    const armHomeGuard = () => {
      const state = window.history.state;
      if (state?.guard || (state?.page && state.page !== 'home')) return;
      window.history.replaceState({ page: 'home', root: true }, '', '/');
      window.history.pushState({ page: 'home', guard: true }, '', '/');
    };

    if (startPage === 'home') {
      armHomeGuard();
    } else if (!window.history.state?.page) {
      window.history.replaceState({ page: 'home', root: true }, '', '/');
      window.history.pushState({ page: 'home', guard: true }, '', '/');
      window.history.pushState({ page: startPage }, '', getRoutePath(startPage));
    }

    const handleFirstGesture = () => {
      if (gestureArmedRef.current) return;
      gestureArmedRef.current = true;
      if (currentPageRef.current === 'home' && !window.history.state?.guard) {
        armHomeGuard();
      } else if (currentPageRef.current === 'home' && window.history.state?.guard) {
        window.history.replaceState({ page: 'home', guard: true, activated: true }, '', '/');
      }
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    const handlePopState = () => {
      if (isExitingRef.current) return;

      const locPage = getPageFromLocation();

      if (locPage !== 'home' && locPage !== currentPageRef.current) {
        currentPageRef.current = locPage;
        setCurrentPage(locPage);
        setShowExitModal(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (currentPageRef.current !== 'home') {
        currentPageRef.current = 'home';
        setCurrentPage('home');
        setShowExitModal(false);
        window.history.replaceState({ page: 'home', guard: true }, '', '/');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.history.pushState({ page: 'home', guard: true }, '', '/');
        setShowExitModal(true);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, []);

  // Close exit modal on Escape key
  useEffect(() => {
    if (!showExitModal) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowExitModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showExitModal]);

  const navigateTo = useCallback((pageId, sectionId = null) => {
    const target = VALID_PAGES.has(pageId) ? pageId : 'home';

    if (target === currentPageRef.current) {
      if (sectionId) {
        setScrollTarget(sectionId);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (target === 'home') {
      if (currentPageRef.current !== 'home') {
        setScrollTarget(null);
        window.history.back();
      }
      return;
    } else if (currentPageRef.current === 'home') {
      window.history.pushState({ page: target }, '', getRoutePath(target));
    } else {
      window.history.replaceState({ page: target }, '', getRoutePath(target));
    }

    currentPageRef.current = target;
    setCurrentPage(target);
    setScrollTarget(sectionId);
    setShowExitModal(false);
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleStayOnSite = () => {
    setShowExitModal(false);
  };

  const handleConfirmExit = () => {
    isExitingRef.current = true;
    setShowExitModal(false);
    if (window.history.length > 2) {
      window.history.go(-2);
    } else {
      window.history.back();
      window.close();
    }
  };

  const handleLoaderFinish = useCallback(() => {
    setShowLoader(false);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={navigateTo} />;
      case 'about':
        return <About />;
      case 'services':
        return <Services />;
      case 'products':
        return <Products />;
      case 'technologies':
        return <Technologies />;
      case 'industries':
        return <Industries />;
      case 'team':
        return <Team />;
      case 'careers':
        return <Careers />;
      case 'contact':
        return <Contact scrollTarget={scrollTarget} onScrolled={() => setScrollTarget(null)} />;
      default:
        return <Home setCurrentPage={navigateTo} />;
    }
  };

  return (
    <div className="app-wrapper">
      {showLoader && <PageLoader onFinish={handleLoaderFinish} />}

      {/* Sticky Global Navigation */}
      <Navbar currentPage={currentPage} setCurrentPage={navigateTo} />

      {/* Main Page Area */}
      <main style={{ minHeight: '80vh' }}>
        {renderPage()}
      </main>

      {/* Corporate Global Footer */}
      <Footer setCurrentPage={navigateTo} />

      {/* Floating ScrollToTop helper button */}
      <ScrollToTop />

      {/* Exit Website Confirmation Popup on Home Back */}
      {showExitModal && (
        <div
          className="exit-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-modal-title"
          onClick={handleStayOnSite}
        >
          <div className="exit-modal-card glass-card" onClick={(e) => e.stopPropagation()}>
            <div className="exit-modal-icon" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </div>
            <h3 id="exit-modal-title">Exit Website?</h3>
            <p>Are you sure you want to leave RJ-TechWorks?</p>
            <div className="exit-modal-actions">
              <button type="button" className="btn btn-secondary" onClick={handleStayOnSite}>
                Stay on Site
              </button>
              <button type="button" className="btn btn-primary" onClick={handleConfirmExit}>
                Exit Website
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
