import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from './lib/gsap';
import { installMediaProtection } from './lib/security';
import { LanguageProvider } from './i18n/LanguageProvider';
import { Navbar } from './components/Navbar/Navbar';
import { BookingModal } from './components/BookingModal/BookingModal';
import { HeroSection } from './sections/HeroSection/HeroSection';
import { DesignSection } from './sections/DesignSection/DesignSection';
import { TechSection } from './sections/TechSection/TechSection';
import { GallerySection } from './sections/GallerySection/GallerySection';
import { DealershipSection } from './sections/DealershipSection/DealershipSection';
import { FinalCtaSection } from './sections/FinalCtaSection/FinalCtaSection';
import { LegalPage } from './pages/LegalPage/LegalPage';
import { ThankYouPage } from './pages/ThankYouPage/ThankYouPage';
import type {
  BookingConfirmation,
  BookingMode,
  LegalDocType,
} from './data/navigation';

type AppRoute = 'home' | 'gracias' | LegalDocType;

function resolveRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase();
  if (normalized === '/terminos') return 'terminos';
  if (normalized === '/privacidad') return 'privacidad';
  if (normalized === '/gracias') return 'gracias';
  return 'home';
}

function AppRouter() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined'
      ? resolveRoute(window.location.pathname)
      : 'home',
  );
  const [bookingMode, setBookingMode] = useState<BookingMode | null>(null);
  const [lastConfirmation, setLastConfirmation] =
    useState<BookingConfirmation | null>(null);
  const pendingHashRef = useRef<string | null>(null);

  useEffect(() => {
    const cleanupMediaGuard = installMediaProtection();

    const handlePopState = () => {
      setBookingMode(null);
      const nextRoute = resolveRoute(window.location.pathname);
      if (nextRoute !== 'gracias') {
        setLastConfirmation(null);
      }
      setRoute(nextRoute);
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      cleanupMediaGuard();
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  useEffect(() => {
    if (route !== 'home') return;

    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      const targetHash = pendingHashRef.current;
      pendingHashRef.current = null;

      if (targetHash && targetHash !== '#hero') {
        const targetEl = document.querySelector(targetHash);
        targetEl?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    });

    return () => window.cancelAnimationFrame(raf);
  }, [route]);

  const navigateHome = useCallback(() => {
    setLastConfirmation(null);
    pendingHashRef.current = '#hero';
    if (window.location.pathname !== '/') {
      window.history.pushState(null, '', '/');
    }
    setRoute('home');
  }, []);

  const navigateToSection = useCallback((hash: string) => {
    setLastConfirmation(null);
    pendingHashRef.current = hash;
    if (window.location.pathname !== '/') {
      window.history.pushState(null, '', '/');
    }
    setRoute('home');
  }, []);

  const navigateLegal = useCallback((doc: LegalDocType) => {
    setBookingMode(null);
    setLastConfirmation(null);
    const targetPath = `/${doc}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    setRoute(doc);
  }, []);

  const openAppointmentModal = useCallback(() => {
    setBookingMode('appointment');
  }, []);

  const openTestDriveModal = useCallback(() => {
    setBookingMode('test-drive');
  }, []);

  const closeBookingModal = useCallback(() => {
    setBookingMode(null);
  }, []);

  const handleBookingSuccess = useCallback(
    (confirmation: BookingConfirmation) => {
      setBookingMode(null);
      setLastConfirmation(confirmation);
      if (window.location.pathname !== '/gracias') {
        window.history.pushState(null, '', '/gracias');
      }
      setRoute('gracias');
    },
    [],
  );

  if (route === 'terminos' || route === 'privacidad') {
    return (
      <LegalPage
        docType={route}
        onNavigateHome={navigateHome}
        onNavigateLegal={navigateLegal}
      />
    );
  }

  if (route === 'gracias') {
    return (
      <ThankYouPage
        confirmation={lastConfirmation}
        onNavigateSection={navigateToSection}
        onOpenLegal={navigateLegal}
      />
    );
  }

  return (
    <>
      <Navbar hideTriggerSelector="#finale-section" />
      <main>
        <HeroSection />
        <DesignSection />
        <TechSection />
        <GallerySection />
        <DealershipSection onOpenAppointment={openAppointmentModal} />
        <FinalCtaSection
          onOpenLegal={navigateLegal}
          onOpenTestDrive={openTestDriveModal}
        />
      </main>
      <BookingModal
        mode={bookingMode}
        onClose={closeBookingModal}
        onSubmitSuccess={handleBookingSuccess}
      />
    </>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <AppRouter />
    </LanguageProvider>
  );
}

export default App;
