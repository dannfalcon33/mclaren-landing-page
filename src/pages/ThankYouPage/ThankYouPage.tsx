import { memo, useEffect, useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { Navbar } from '../../components/Navbar/Navbar';
import { Footer } from '../../components/Footer/Footer';
import type {
  BookingConfirmation,
  LegalDocType,
} from '../../data/navigation';
import './ThankYouPage.css';

interface ThankYouPageProps {
  readonly confirmation: BookingConfirmation | null;
  readonly onNavigateSection: (hash: string) => void;
  readonly onOpenLegal: (doc: LegalDocType) => void;
}

export const ThankYouPage = memo(function ThankYouPage({
  confirmation,
  onNavigateSection,
  onOpenLegal,
}: ThankYouPageProps) {
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useGSAP(
    () => {
      const stageEl = stageRef.current;
      if (!stageEl) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(['.thankyou-emblem', '.thankyou-reveal'], {
          autoAlpha: 1,
          clearProps: 'transform',
        });
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(
          '.thankyou-emblem',
          { scale: 0.88, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, duration: 1.1 },
          0,
        ).fromTo(
          '.thankyou-reveal',
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.75, stagger: 0.1 },
          0.25,
        );
      });
    },
    { scope: stageRef },
  );

  const isAppointment = confirmation?.mode === 'appointment';
  const eyebrow = confirmation
    ? isAppointment
      ? 'CITA CON ESPECIALISTA'
      : 'PRUEBA DE MANEJO 750S'
    : 'SOLICITUD RECIBIDA';

  const heading = confirmation?.name
    ? `Gracias, ${confirmation.name}.`
    : 'Gracias por tu solicitud.';

  const description = confirmation
    ? isAppointment
      ? 'Tu cita con un agente especialista ha sido registrada. Nuestro equipo se pondrá en contacto contigo para confirmar tu visita privada.'
      : 'Tu solicitud de prueba de manejo para el McLaren 750S ha sido registrada. Un asesor coordinará contigo los detalles de la experiencia.'
    : 'Hemos recibido tu solicitud correctamente. Nuestro equipo se pondrá en contacto contigo a la brevedad.';

  return (
    <div className="thankyou-page">
      <Navbar
        hideTriggerSelector="#thankyou-footer"
        onNavigateSection={onNavigateSection}
        immediate
      />

      <main ref={stageRef} className="thankyou">
        {/* Multi-Layer Pure Black Depth Background + Centered Papaya Orange McLaren Emblem */}
        <div className="thankyou-bg" aria-hidden="true">
          <div className="thankyou-bg__base" />
          <div className="thankyou-bg__planes" />
          <div className="thankyou-bg__halo" />

          {/* Centered Iconic McLaren Speedmark Emblem in Papaya Orange */}
          <div className="thankyou-emblem">
            <svg
              className="thankyou-emblem__svg"
              viewBox="18.8 9.9 5.5 3.3"
              fill="none"
            >
              <defs>
                <linearGradient
                  id="thankyou-papaya"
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
                fill="url(#thankyou-papaya)"
              />
            </svg>
          </div>
        </div>

        <div className="thankyou__inner">
          <p className="thankyou__eyebrow thankyou-reveal">
            <span className="thankyou__eyebrow-line" aria-hidden="true" />
            <span>{eyebrow}</span>
            <span className="thankyou__eyebrow-line" aria-hidden="true" />
          </p>

          <h1 className="thankyou__title thankyou-reveal">{heading}</h1>

          <p className="thankyou__description thankyou-reveal">{description}</p>

          {confirmation ? (
            <dl className="thankyou__summary thankyou-reveal">
              <div className="thankyou__summary-item">
                <dt>Referencia</dt>
                <dd>{confirmation.reference}</dd>
              </div>
              <div className="thankyou__summary-item">
                <dt>{isAppointment ? 'Concesionario' : 'Vehículo'}</dt>
                <dd>{confirmation.detail}</dd>
              </div>
              {confirmation.date ? (
                <div className="thankyou__summary-item">
                  <dt>Fecha solicitada</dt>
                  <dd>{confirmation.date}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}

          <div className="thankyou__actions thankyou-reveal">
            <button
              type="button"
              className="pill-cta thankyou__cta"
              onClick={() => onNavigateSection('#hero')}
            >
              Volver al inicio
            </button>
          </div>

          <p className="thankyou__disclaimer thankyou-reveal">
            Demostración de portafolio — no corresponde a una reserva comercial
            oficial de McLaren Automotive.
          </p>
        </div>
      </main>

      <div id="thankyou-footer" className="thankyou-footer-wrap">
        <Footer
          onOpenLegal={onOpenLegal}
          onNavigateSection={onNavigateSection}
        />
      </div>
    </div>
  );
});
