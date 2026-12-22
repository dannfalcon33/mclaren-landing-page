import { memo, useEffect } from 'react';
import { McLarenLogo } from '../../components/McLarenLogo/McLarenLogo';
import type { LegalDocType } from '../../data/navigation';
import './LegalPage.css';

interface LegalSection {
  readonly heading: string;
  readonly body: readonly string[];
}

interface LegalDocument {
  readonly eyebrow: string;
  readonly title: string;
  readonly updatedAt: string;
  readonly notice: string;
  readonly sections: readonly LegalSection[];
}

const LEGAL_DOCUMENTS: Record<LegalDocType, LegalDocument> = {
  terminos: {
    eyebrow: 'DOCUMENTACIÓN LEGAL',
    title: 'Términos y Condiciones',
    updatedAt: 'Última actualización: Diciembre 2026',
    notice:
      'Aviso importante: Este sitio web es un proyecto personal de portafolio de diseño y desarrollo front-end con fines exclusivamente demostrativos y educativos. No es una página oficial ni una plataforma comercial o de ventas de McLaren Automotive.',
    sections: [
      {
        heading: '1. Naturaleza del sitio web',
        body: [
          'Esta landing page fue creada únicamente como pieza de portafolio profesional para demostrar habilidades de diseño editorial, arquitectura React y coreografía interactiva con GSAP.',
          'Ningún botón, enlace o llamado a la acción ("Reservar Prueba", "Agendar una cita", "Reservar Prueba de Manejo") constituye una oferta comercial vinculante, cotización real ni reserva oficial de vehículos.',
        ],
      },
      {
        heading: '2. Propiedad intelectual y marcas registradas',
        body: [
          'El nombre "McLaren", el modelo "750S", sus logotipos y las especificaciones técnicas referenciadas pertenecen exclusivamente a McLaren Automotive Limited y a sus respectivos titulares.',
          'Su uso en este proyecto es estrictamente demostrativo, sin ánimo de lucro y sin implicar afiliación, patrocinio, representación ni respaldo alguno por parte de McLaren Automotive.',
        ],
      },
      {
        heading: '3. Uso permitido del contenido',
        body: [
          'El visitante puede navegar e inspeccionar libremente la interfaz con fines de evaluación técnica o visual. Queda prohibido presentar este sitio como un canal oficial de venta, distribución o representación comercial de la marca.',
        ],
      },
      {
        heading: '4. Exactitud de la información',
        body: [
          'Las cifras de rendimiento (potencia, aceleración y velocidad máxima) y textos descriptivos se incluyen con carácter ilustrativo para recrear una experiencia editorial automotriz. Para información oficial y actualizada, consulta siempre los canales oficiales de McLaren Automotive.',
        ],
      },
      {
        heading: '5. Enlaces a sitios externos y limitación de responsabilidad',
        body: [
          'Este proyecto puede contener enlaces informativos hacia sitios o redes sociales oficiales de terceros. El autor del portafolio no controla ni asume responsabilidad por el contenido, disponibilidad o políticas de dichos sitios externos.',
        ],
      },
    ],
  },
  privacidad: {
    eyebrow: 'DOCUMENTACIÓN LEGAL',
    title: 'Política de Privacidad',
    updatedAt: 'Última actualización: Diciembre 2026',
    notice:
      'Aviso de portafolio: Esta página es una demostración técnica estática y no pertenece a McLaren Automotive. No recopilamos, almacenamos ni comercializamos datos personales de los visitantes.',
    sections: [
      {
        heading: '1. Datos que recopilamos',
        body: [
          'Esta landing page de portafolio no cuenta con formularios de registro, sistemas de pago, bases de datos de usuarios ni mecanismos de captura de información personal identificable.',
          'La navegación por las distintas secciones, la galería fotográfica y las animaciones interactivas ocurre completamente en el navegador del usuario.',
        ],
      },
      {
        heading: '2. Cookies y tecnologías de seguimiento',
        body: [
          'Este sitio no instala cookies de seguimiento, perfiles publicitarios ni herramientas de analítica invasiva. Únicamente se respeta la configuración nativa del sistema del usuario (como la preferencia de movimiento reducido prefers-reduced-motion).',
        ],
      },
      {
        heading: '3. Recursos externos y tipografías',
        body: [
          'Para mostrar la dirección de arte editorial, la aplicación solicita las familias tipográficas Sora y Plus Jakarta Sans desde Google Fonts. Dicha petición técnica puede exponer la dirección IP del navegador a los servidores de Google conforme a su propia política de privacidad.',
        ],
      },
      {
        heading: '4. Enlaces a terceros',
        body: [
          'Los íconos sociales del pie de página redirigen a perfiles públicos externos (YouTube, Instagram, X y sitio oficial de McLaren). Al abandonar esta página de portafolio, aplican exclusivamente las políticas de privacidad de cada plataforma externa.',
        ],
      },
      {
        heading: '5. Cambios en esta política',
        body: [
          'Esta política estándar puede actualizarse si el proyecto de portafolio incorpora nuevas demostraciones interactivas en el futuro. La fecha de vigencia siempre se indicará al inicio de este documento.',
        ],
      },
    ],
  },
};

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
  const doc = LEGAL_DOCUMENTS[docType];
  const otherDoc: LegalDocType =
    docType === 'terminos' ? 'privacidad' : 'terminos';
  const otherLabel =
    otherDoc === 'terminos'
      ? 'Ver Términos y Condiciones'
      : 'Ver Política de Privacidad';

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
            aria-label="McLaren 750S — Volver al inicio"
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
            Volver a la landing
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

          <aside className="legal-page__notice" aria-label="Aviso de portafolio">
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
              Volver al inicio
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
