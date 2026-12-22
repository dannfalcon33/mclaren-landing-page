import { memo, useEffect } from 'react';
import { McLarenLogo } from '../../components/McLarenLogo/McLarenLogo';
import { useLanguage } from '../../i18n/languageContext';
import type { LegalDocType } from '../../data/navigation';
import './LegalPage.css';

interface LegalPageProps {
  readonly docType: LegalDocType;
  readonly onNavigateHome: () => void;
  readonly onNavigateLegal: (doc: LegalDocType) => void;
}

export const LegalPage = memo(function LegalPage({
  docType,
  onNavigateHome,
  onNavigateLegal,
}: LegalPageProps) {
  const { t } = useLanguage();
  const legalCopy = t.legal;
  const doc = legalCopy.documents[docType];
  const otherDoc: LegalDocType =
    docType === 'terminos' ? 'privacidad' : 'terminos';
  const otherLabel =
    otherDoc === 'terminos' ? legalCopy.viewTerms : legalCopy.viewPrivacy;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [docType]);

  return (
    <div className="legal-page">
      <header className="legal-page__header">
        <div className="legal-page__header-inner">
          <a
            href="/"
            className="legal-page__brand"
            aria-label={t.nav.brandAria}
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
          >
            <McLarenLogo className="legal-page__logo-svg" />
          </a>

          <button
            type="button"
            className="pill-cta legal-page__back-btn"
            onClick={onNavigateHome}
          >
            {legalCopy.backToLanding}
          </button>
        </div>
      </header>

      <main className="legal-page__main">
        <article className="legal-page__article">
          <p className="legal-page__eyebrow">
            <span>{doc.eyebrow}</span>
            <span className="legal-page__eyebrow-line" aria-hidden="true" />
          </p>

          <h1 className="legal-page__title">{doc.title}</h1>
          <p className="legal-page__meta">{doc.updatedAt}</p>

          <aside className="legal-page__notice" aria-label={legalCopy.noticeAria}>
            <p>{doc.notice}</p>
          </aside>

          <div className="legal-page__sections">
            {doc.sections.map((section) => (
              <section key={section.heading} className="legal-page__section">
                <h2 className="legal-page__section-title">{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="legal-page__paragraph">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="legal-page__actions">
            <button
              type="button"
              className="pill-cta"
              onClick={onNavigateHome}
            >
              {legalCopy.backHome}
            </button>
            <button
              type="button"
              className="pill-cta"
              onClick={() => onNavigateLegal(otherDoc)}
            >
              {otherLabel}
            </button>
          </div>
        </article>
      </main>
    </div>
  );
});
