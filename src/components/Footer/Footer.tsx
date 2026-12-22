import { memo, type MouseEvent } from 'react';
import { McLarenLogo } from '../McLarenLogo/McLarenLogo';
import { SITE_NAV_ITEMS, type LegalDocType } from '../../data/navigation';
import './Footer.css';

interface FooterProps {
  readonly onOpenLegal: (doc: LegalDocType) => void;
  readonly onNavigateSection?: (hash: string) => void;
}

const YOUTUBE_ICON = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect
      x="2.5"
      y="5.5"
      width="19"
      height="13"
      rx="3.5"
      fill="currentColor"
    />
    <path d="M10.2 9.4L15.2 12L10.2 14.6V9.4Z" fill="#070606" />
  </svg>
);

const INSTAGRAM_ICON = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect
      x="3.5"
      y="3.5"
      width="17"
      height="17"
      rx="4.5"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <circle cx="12" cy="12" r="3.8" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
  </svg>
);

const X_ICON = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M4.5 4.5L19.5 19.5M19.5 4.5L4.5 19.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const GLOBE_ICON = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
    <ellipse
      cx="12"
      cy="12"
      rx="4"
      ry="8.5"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <path
      d="M4 9.5H20M4 14.5H20"
      stroke="currentColor"
      strokeWidth="1.35"
    />
  </svg>
);

const CHEVRON_DOWN = (
  <svg
    className="footer__lang-chevron"
    viewBox="0 0 12 12"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M2.5 4.5L6 8L9.5 4.5"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Footer = memo(function Footer({
  onOpenLegal,
  onNavigateSection,
}: FooterProps) {
  const handleSectionLink = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (onNavigateSection) {
      event.preventDefault();
      onNavigateSection(href);
    }
  };

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div
          className="footer__divider footer__divider--top footer-reveal-line"
          aria-hidden="true"
        />

        <div className="footer__top">
          <a
            href="#hero"
            className="footer__brand footer-reveal-item"
            aria-label="McLaren — Volver al inicio"
            onClick={(e) => handleSectionLink(e, '#hero')}
          >
            <McLarenLogo className="footer__logo-svg" />
          </a>

          <nav className="footer__nav" aria-label="Navegación del pie de página">
            <ul className="footer__nav-list">
              {SITE_NAV_ITEMS.map((link) => (
                <li key={link.label} className="footer-reveal-item">
                  <a
                    href={link.href}
                    className="footer__nav-link"
                    onClick={(e) => handleSectionLink(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div
            className="footer__social footer-reveal-item"
            aria-label="Redes oficiales"
          >
            <a
              href="https://www.youtube.com/@McLarenAutomotive"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link footer__social-link--accent"
              aria-label="YouTube de McLaren"
            >
              {YOUTUBE_ICON}
            </a>
            <a
              href="https://www.instagram.com/mclarenauto/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="Instagram de McLaren"
            >
              {INSTAGRAM_ICON}
            </a>
            <a
              href="https://x.com/McLarenAuto"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="X de McLaren"
            >
              {X_ICON}
            </a>
            <a
              href="https://cars.mclaren.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="Sitio web oficial de McLaren"
            >
              {GLOBE_ICON}
            </a>
          </div>
        </div>

        <div className="footer__divider footer-reveal-line" aria-hidden="true" />

        <div className="footer__bottom">
          <p className="footer__copyright footer-reveal-item">
            © 2026 McLaren 750S — Proyecto de portafolio (no afiliado a McLaren
            Automotive).
          </p>

          <div className="footer__legal-group footer-reveal-item">
            <div className="footer__legal-links">
              <a
                href="/terminos"
                className="footer__legal-link"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegal('terminos');
                }}
              >
                Términos y Condiciones
              </a>
              <span className="footer__legal-sep" aria-hidden="true">
                |
              </span>
              <a
                href="/privacidad"
                className="footer__legal-link"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegal('privacidad');
                }}
              >
                Política de Privacidad
              </a>
            </div>

            <span className="footer__lang" aria-label="Idioma actual: Español">
              <span>ES</span>
              {CHEVRON_DOWN}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
});
