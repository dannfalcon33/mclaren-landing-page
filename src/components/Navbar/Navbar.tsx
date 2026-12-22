import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap';
import { McLarenLogo } from '../McLarenLogo/McLarenLogo';
import { useLanguage } from '../../i18n/languageContext';
import './Navbar.css';

const MCLAREN_WORDMARK = <McLarenLogo className="navbar__logo-svg" />;

interface NavbarProps {
  readonly hideTriggerSelector?: string;
  readonly onNavigateSection?: (hash: string) => void;
  readonly immediate?: boolean;
}

export const Navbar = memo(function Navbar({
  hideTriggerSelector = '#finale-section',
  onNavigateSection,
  immediate = false,
}: NavbarProps) {
  const { t } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const drawerBgLogoRef = useRef<HTMLDivElement>(null);
  const drawerTlRef = useRef<gsap.core.Timeline | null>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const isAnimatingRef = useRef(false);
  const menuOpenRef = useRef(false);

  const runOpenMenuRef = useRef<() => void>(() => {});
  const runCloseMenuRef = useRef<(afterClose?: () => void) => void>(() => {});

  useGSAP(
    (_context, contextSafe) => {
      const headerEl = headerRef.current;
      const drawerEl = drawerRef.current;
      const drawerLogoEl = drawerBgLogoRef.current;
      if (!headerEl || !drawerEl || !drawerLogoEl) return;

      const mm = gsap.matchMedia();

      // Static visible header state for reduced motion
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(['.hero-nav-item', '.hero-nav-divider'], {
          autoAlpha: 1,
          clearProps: 'transform',
        });
      });

      // Stage 2 Hero entrance: header items descend one by one, then draw <hr>
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (immediate) {
          gsap.set(['.hero-nav-item', '.hero-nav-divider'], {
            autoAlpha: 1,
            clearProps: 'transform',
          });
          return;
        }

        gsap.set('.hero-nav-item', { y: -22, autoAlpha: 0 });
        gsap.set('.hero-nav-divider', { scaleX: 0, autoAlpha: 0 });

        const navIntroTl = gsap.timeline({ delay: 0.55 });
        navIntroTl
          .to('.hero-nav-item', {
            y: 0,
            autoAlpha: 1,
            duration: 0.45,
            stagger: 0.065,
            ease: 'power3.out',
          })
          .to(
            '.hero-nav-divider',
            {
              scaleX: 1,
              autoAlpha: 1,
              duration: 0.6,
              ease: 'power3.inOut',
            },
            '>-0.05',
          );
      });

      // Initialize closed full-screen drawer offscreen
      gsap.set(drawerEl, { yPercent: -100, autoAlpha: 0 });
      gsap.set(drawerLogoEl, { scale: 0.9, autoAlpha: 0 });
      gsap.set('.navbar__drawer-anim', { x: 64, y: -10, autoAlpha: 0 });

      // Open choreography: full-screen dropdown unfolds -> orange emblem -> items top-to-bottom, right-to-left
      const openMenu = contextSafe
        ? contextSafe(() => {
            if (isAnimatingRef.current || menuOpenRef.current) return;
            const reducedMotion = window.matchMedia(
              '(prefers-reduced-motion: reduce)',
            ).matches;

            drawerTlRef.current?.kill();
            isAnimatingRef.current = true;
            menuOpenRef.current = true;
            setMenuOpen(true);

            if (reducedMotion) {
              gsap.set(drawerEl, { yPercent: 0, autoAlpha: 1 });
              gsap.set(drawerLogoEl, { scale: 1, autoAlpha: 0.14 });
              gsap.set('.navbar__drawer-anim', { x: 0, y: 0, autoAlpha: 1 });
              isAnimatingRef.current = false;
              return;
            }

            gsap.set(drawerEl, { yPercent: -100, autoAlpha: 1 });
            gsap.set(drawerLogoEl, { scale: 0.9, autoAlpha: 0 });
            gsap.set('.navbar__drawer-anim', { x: 64, y: -12, autoAlpha: 0 });

            const tl = gsap.timeline({
              onComplete: () => {
                isAnimatingRef.current = false;
              },
            });

            tl.to(drawerEl, {
              yPercent: 0,
              duration: 0.48,
              ease: 'power3.inOut',
            })
              .to(
                drawerLogoEl,
                {
                  scale: 1,
                  autoAlpha: 0.14,
                  duration: 0.65,
                  ease: 'power2.out',
                },
                '-=0.18',
              )
              .to(
                '.navbar__drawer-anim',
                {
                  x: 0,
                  y: 0,
                  autoAlpha: 1,
                  duration: 0.42,
                  stagger: 0.075,
                  ease: 'power3.out',
                },
                '-=0.38',
              );

            drawerTlRef.current = tl;
          })
        : () => {};

      // Close choreography: options bottom-to-top exiting left-to-right -> once all gone, retract drawer
      const closeMenu = contextSafe
        ? contextSafe((afterClose?: () => void) => {
            if (!menuOpenRef.current) {
              afterClose?.();
              return;
            }

            const reducedMotion = window.matchMedia(
              '(prefers-reduced-motion: reduce)',
            ).matches;

            drawerTlRef.current?.kill();
            isAnimatingRef.current = true;
            menuOpenRef.current = false;
            setMenuOpen(false);

            if (reducedMotion) {
              gsap.set(drawerEl, { yPercent: -100, autoAlpha: 0 });
              gsap.set(drawerLogoEl, { autoAlpha: 0 });
              gsap.set('.navbar__drawer-anim', { autoAlpha: 0 });
              isAnimatingRef.current = false;
              afterClose?.();
              return;
            }

            const tl = gsap.timeline({
              onComplete: () => {
                gsap.set(drawerEl, { autoAlpha: 0 });
                isAnimatingRef.current = false;
                afterClose?.();
              },
            });

            tl.to('.navbar__drawer-anim', {
              x: 68,
              autoAlpha: 0,
              duration: 0.28,
              stagger: { each: 0.055, from: 'end' },
              ease: 'power3.in',
            })
              .to(
                drawerLogoEl,
                {
                  scale: 0.92,
                  autoAlpha: 0,
                  duration: 0.24,
                  ease: 'power2.in',
                },
                '>-0.06',
              )
              .to(
                drawerEl,
                {
                  yPercent: -100,
                  duration: 0.42,
                  ease: 'power3.inOut',
                },
                '>-0.08',
              );

            drawerTlRef.current = tl;
          })
        : () => {};

      runOpenMenuRef.current = openMenu;
      runCloseMenuRef.current = closeMenu;

      // Slim sticky glass bar after scrolling past Hero top
      ScrollTrigger.create({
        start: 60,
        end: 'max',
        onEnter: () => headerEl.classList.add('navbar--scrolled'),
        onLeaveBack: () => headerEl.classList.remove('navbar--scrolled'),
      });

      // Hide sticky header smoothly when reaching the final footer section
      const hideTarget = document.querySelector(hideTriggerSelector);
      if (hideTarget) {
        const reducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches;

        ScrollTrigger.create({
          trigger: hideTarget,
          start: 'top 65%',
          onEnter: () => {
            if (menuOpenRef.current) {
              closeMenu();
            }
            gsap.to(headerEl, {
              yPercent: -115,
              autoAlpha: 0,
              duration: reducedMotion ? 0 : 0.4,
              ease: 'power3.out',
              overwrite: 'auto',
              onStart: () => {
                headerEl.style.pointerEvents = 'none';
              },
            });
          },
          onLeaveBack: () => {
            gsap.to(headerEl, {
              yPercent: 0,
              autoAlpha: 1,
              duration: reducedMotion ? 0 : 0.35,
              ease: 'power3.out',
              overwrite: 'auto',
              onStart: () => {
                headerEl.style.pointerEvents = 'auto';
              },
            });
          },
        });
      }
    },
    { scope: rootRef, dependencies: [hideTriggerSelector, immediate] },
  );

  const toggleMenu = useCallback(() => {
    if (menuOpenRef.current) {
      runCloseMenuRef.current();
    } else {
      runOpenMenuRef.current();
    }
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        runCloseMenuRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleDesktopLinkClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, href: string) => {
      if (onNavigateSection) {
        event.preventDefault();
        onNavigateSection(href);
      }
    },
    [onNavigateSection],
  );

  const handleDrawerLinkClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, href: string) => {
      event.preventDefault();
      runCloseMenuRef.current(() => {
        if (onNavigateSection) {
          onNavigateSection(href);
          return;
        }
        const target = document.querySelector(href);
        target?.scrollIntoView({ behavior: 'smooth' });
      });
    },
    [onNavigateSection],
  );

  return (
    <div ref={rootRef} className="navbar-root">
      <header
        ref={headerRef}
        className={`navbar ${menuOpen ? 'navbar--menu-open' : ''}`}
      >
        <div className="navbar__inner">
          <a
            href="#hero"
            className="navbar__brand hero-nav-item"
            aria-label={t.nav.brandAria}
            onClick={(e) => {
              if (menuOpenRef.current) {
                handleDrawerLinkClick(e, '#hero');
              } else {
                handleDesktopLinkClick(e, '#hero');
              }
            }}
          >
            {MCLAREN_WORDMARK}
          </a>

          <nav className="navbar__nav" aria-label={t.nav.mainNavAria}>
            <ul className="navbar__list">
              {t.nav.items.map((item) => (
                <li key={item.href} className="navbar__item hero-nav-item">
                  <a
                    href={item.href}
                    className="navbar__link"
                    onClick={(e) => handleDesktopLinkClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions hero-nav-item">
            <a
              href="#reservar"
              className="pill-cta navbar__cta"
              onClick={(e) => handleDesktopLinkClick(e, '#reservar')}
            >
              {t.nav.cta}
            </a>

            <button
              type="button"
              className={`navbar__menu-btn ${menuOpen ? 'is-open' : ''}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
              onClick={toggleMenu}
            >
              <span className="navbar__menu-line" />
              <span className="navbar__menu-line" />
              <span className="navbar__menu-line" />
            </button>
          </div>
        </div>

        <div className="navbar__divider-wrap" aria-hidden="true">
          <hr className="navbar__divider hero-nav-divider" />
        </div>
      </header>

      {/* Full-Screen Responsive Dropdown Overlay */}
      <div
        id="mobile-nav-drawer"
        ref={drawerRef}
        className="navbar__drawer"
        role="region"
        aria-label={t.nav.mobileDrawerAria}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        {/* Background Papaya Orange McLaren Logo at subtle opacity */}
        <div
          ref={drawerBgLogoRef}
          className="navbar__drawer-bg-logo"
          aria-hidden="true"
        >
          <svg
            className="navbar__drawer-bg-svg"
            viewBox="18.8 9.9 5.5 3.3"
            fill="none"
          >
            <defs>
              <linearGradient
                id="drawer-papaya"
                x1="0"
                y1="1"
                x2="1"
                y2="0"
              >
                <stop offset="0%" stopColor="#FF5200" />
                <stop offset="55%" stopColor="#FF6A00" />
                <stop offset="100%" stopColor="#FF8C24" />
              </linearGradient>
            </defs>
            <path
              d="M19.062 11.713c3.305-2.139 7.748-2.208 2.564 1.248l.082-.11c1.467-2.016-1.522-1.563-2.578-1.166l-.068.028z"
              fill="url(#drawer-papaya)"
            />
          </svg>
        </div>

        <div className="navbar__drawer-content">
          <ul className="navbar__drawer-list">
            {t.nav.items.map((item) => (
              <li key={item.href} className="navbar__drawer-item navbar__drawer-anim">
                <a
                  href={item.href}
                  className="navbar__drawer-link"
                  onClick={(e) => handleDrawerLinkClick(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar__drawer-cta-wrap navbar__drawer-anim">
            <a
              href="#reservar"
              className="pill-cta navbar__drawer-cta"
              onClick={(e) => handleDrawerLinkClick(e, '#reservar')}
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
});
