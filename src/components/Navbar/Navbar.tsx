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
import { SITE_NAV_ITEMS } from '../../data/navigation';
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
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  useGSAP(
    () => {
      const headerEl = headerRef.current;
      if (!headerEl) return;

      const mm = gsap.matchMedia();

      // Static visible state for reduced motion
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

      // Slim sticky glass bar after scrolling past the top of the Hero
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
            setMenuOpen(false);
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
    { scope: headerRef, dependencies: [hideTriggerSelector, immediate] },
  );

  const handleLinkClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, href: string) => {
      if (onNavigateSection) {
        event.preventDefault();
        closeMenu();
        onNavigateSection(href);
      } else {
        closeMenu();
      }
    },
    [onNavigateSection, closeMenu],
  );

  return (
    <header ref={headerRef} className="navbar">
      <div className="navbar__inner">
        <a
          href="#hero"
          className="navbar__brand hero-nav-item"
          aria-label="McLaren 750S — Inicio"
          onClick={(e) => handleLinkClick(e, '#hero')}
        >
          {MCLAREN_WORDMARK}
        </a>

        <nav className="navbar__nav" aria-label="Navegación principal">
          <ul className="navbar__list">
            {SITE_NAV_ITEMS.map((item) => (
              <li key={item.label} className="navbar__item hero-nav-item">
                <a
                  href={item.href}
                  className="navbar__link"
                  onClick={(e) => handleLinkClick(e, item.href)}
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
            onClick={(e) => handleLinkClick(e, '#reservar')}
          >
            Reservar Prueba
          </a>

          <button
            type="button"
            className="navbar__menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={toggleMenu}
          >
            <span
              className={`navbar__menu-line ${menuOpen ? 'is-open' : ''}`}
            />
            <span
              className={`navbar__menu-line ${menuOpen ? 'is-open' : ''}`}
            />
          </button>
        </div>
      </div>

      <div className="navbar__divider-wrap" aria-hidden="true">
        <hr className="navbar__divider hero-nav-divider" />
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav-drawer"
          className="navbar__drawer"
          role="region"
          aria-label="Menú móvil"
        >
          <ul className="navbar__drawer-list">
            {SITE_NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="navbar__drawer-link"
                  onClick={(e) => handleLinkClick(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#reservar"
            className="pill-cta navbar__drawer-cta"
            onClick={(e) => handleLinkClick(e, '#reservar')}
          >
            Reservar Prueba
          </a>
        </div>
      ) : null}
    </header>
  );
});
