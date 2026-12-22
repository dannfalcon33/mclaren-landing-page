import { memo, useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import './DealershipSection.css';

interface DealershipSectionProps {
  readonly onOpenAppointment: () => void;
}

const UPPER_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER_ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

const EYEBROW_TEXT = 'EN NUESTRO CONCESIONARIO';
const TITLE_LINES = ['Vive la', 'experiencia', 'McLaren.'] as const;
const DESCRIPTION_TEXT =
  'Visítanos y descubre el 750S en persona. Nuestro equipo está listo para brindarte una experiencia de compra única.';

export const DealershipSection = memo(function DealershipSection({
  onOpenAppointment,
}: DealershipSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const showroomScrollRef = useRef<HTMLDivElement>(null);
  const reflexLayerRef = useRef<HTMLDivElement>(null);
  const shadowLayerRef = useRef<HTMLDivElement>(null);
  const contentScrollRef = useRef<HTMLDivElement>(null);

  const eyebrowLiveRef = useRef<HTMLSpanElement>(null);
  const eyebrowLineRef = useRef<HTMLSpanElement>(null);
  const descLiveRef = useRef<HTMLSpanElement>(null);
  const descCaretRef = useRef<HTMLSpanElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      const showroomEl = showroomScrollRef.current;
      const reflexEl = reflexLayerRef.current;
      const shadowEl = shadowLayerRef.current;
      const contentEl = contentScrollRef.current;
      const eyebrowLiveEl = eyebrowLiveRef.current;
      const eyebrowLineEl = eyebrowLineRef.current;
      const descLiveEl = descLiveRef.current;
      const descCaretEl = descCaretRef.current;
      const ctaWrapEl = ctaWrapRef.current;

      if (
        !sectionEl ||
        !showroomEl ||
        !reflexEl ||
        !shadowEl ||
        !contentEl ||
        !eyebrowLiveEl ||
        !eyebrowLineEl ||
        !descLiveEl ||
        !descCaretEl ||
        !ctaWrapEl
      ) {
        return;
      }

      const charEls = Array.from(
        sectionEl.querySelectorAll<HTMLSpanElement>('.dealership__char-live'),
      );

      const restoreFinalText = () => {
        charEls.forEach((el) => {
          el.textContent = el.dataset.char ?? '';
        });
        eyebrowLiveEl.textContent = EYEBROW_TEXT;
        descLiveEl.textContent = DESCRIPTION_TEXT;
      };

      const mm = gsap.matchMedia();

      // Static accessible final layout when reduced motion is preferred
      mm.add('(prefers-reduced-motion: reduce)', () => {
        restoreFinalText();
        gsap.set(reflexEl, { opacity: 0.92 });
        gsap.set(shadowEl, { opacity: 0.45 });
        gsap.set(descCaretEl, { autoAlpha: 0 });
        gsap.set(
          [showroomEl, contentEl, eyebrowLineEl, charEls, ctaWrapEl],
          { autoAlpha: 1, clearProps: 'transform' },
        );
      });

      // 2.5D ScrollTrigger parallax + Hero-style editorial choreography
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Synchronized showroom + wet reflection + shadow scroll depth
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        });

        scrollTl
          .fromTo(
            showroomEl,
            { yPercent: -5, scale: 1.06 },
            { yPercent: 5, scale: 1.01, ease: 'none' },
            0,
          )
          .fromTo(
            reflexEl,
            { opacity: 0.52 },
            { opacity: 1, ease: 'none' },
            0,
          )
          .fromTo(
            shadowEl,
            { opacity: 0.7 },
            { opacity: 0.3, ease: 'none' },
            0,
          )
          .fromTo(
            contentEl,
            { yPercent: 5 },
            { yPercent: -4, ease: 'none' },
            0,
          );

        // 2. Editorial choreography (eyebrow typewriter -> H2 A-Z decode -> P typewriter -> fast CTA)
        gsap.set(eyebrowLineEl, { scaleX: 0, autoAlpha: 0 });
        gsap.set(charEls, { autoAlpha: 0 });
        gsap.set(descCaretEl, { autoAlpha: 0 });
        gsap.set(ctaWrapEl, { x: -48, autoAlpha: 0 });

        eyebrowLiveEl.textContent = '';
        descLiveEl.textContent = '';

        const editorialTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 76%',
            once: true,
          },
        });

        // Eyebrow <p> typewriter + trailing hairline
        const eyebrowProxy = { count: 0 };
        editorialTl
          .to(
            eyebrowProxy,
            {
              count: EYEBROW_TEXT.length,
              duration: 0.38,
              ease: 'none',
              onUpdate: () => {
                eyebrowLiveEl.textContent = EYEBROW_TEXT.slice(
                  0,
                  Math.round(eyebrowProxy.count),
                );
              },
              onComplete: () => {
                eyebrowLiveEl.textContent = EYEBROW_TEXT;
              },
            },
            0,
          )
          .to(
            eyebrowLineEl,
            {
              scaleX: 1,
              autoAlpha: 1,
              duration: 0.32,
              ease: 'power2.out',
            },
            0.26,
          );

        // H2 letter-by-letter A -> Z decode
        const titleStartLabel = 'dealershipTitleStart';
        editorialTl.addLabel(titleStartLabel, '>-0.08');

        let maxTitleSpan = 0;

        charEls.forEach((charEl, index) => {
          const targetChar = charEl.dataset.char ?? '';
          const upperIdx = UPPER_ALPHABET.indexOf(targetChar);
          const lowerIdx = LOWER_ALPHABET.indexOf(targetChar);
          const alphabet =
            upperIdx !== -1
              ? UPPER_ALPHABET
              : lowerIdx !== -1
                ? LOWER_ALPHABET
                : null;
          const targetIdx = upperIdx !== -1 ? upperIdx : lowerIdx;
          const charDelay = index * 0.026;

          if (!alphabet || targetIdx === -1) {
            const dotDuration = 0.08;
            maxTitleSpan = Math.max(maxTitleSpan, charDelay + dotDuration);
            editorialTl.to(
              charEl,
              {
                autoAlpha: 1,
                duration: dotDuration,
                onStart: () => {
                  charEl.textContent = targetChar;
                },
              },
              `${titleStartLabel}+=${charDelay}`,
            );
            return;
          }

          const charProxy = { step: 0 };
          const cycleDuration = Math.min(0.4, 0.15 + targetIdx * 0.01);
          maxTitleSpan = Math.max(maxTitleSpan, charDelay + cycleDuration);

          editorialTl.to(
            charProxy,
            {
              step: targetIdx,
              duration: cycleDuration,
              ease: 'power1.out',
              onStart: () => {
                gsap.set(charEl, { autoAlpha: 1 });
                charEl.textContent = alphabet[0];
              },
              onUpdate: () => {
                const idx = Math.min(targetIdx, Math.round(charProxy.step));
                charEl.textContent = alphabet[idx];
              },
              onComplete: () => {
                charEl.textContent = targetChar;
              },
            },
            `${titleStartLabel}+=${charDelay}`,
          );
        });

        // Description <p> typewriter effect (zero CLS via hidden ghost)
        const descProxy = { count: 0 };
        editorialTl
          .set(
            descCaretEl,
            { autoAlpha: 1 },
            `${titleStartLabel}+=${maxTitleSpan + 0.04}`,
          )
          .to(
            descProxy,
            {
              count: DESCRIPTION_TEXT.length,
              duration: 1.05,
              ease: 'none',
              onUpdate: () => {
                descLiveEl.textContent = DESCRIPTION_TEXT.slice(
                  0,
                  Math.round(descProxy.count),
                );
              },
              onComplete: () => {
                descLiveEl.textContent = DESCRIPTION_TEXT;
              },
            },
            '<',
          )
          .to(
            descCaretEl,
            {
              autoAlpha: 0,
              duration: 0.25,
              ease: 'power1.out',
            },
            '>0.08',
          );

        // CTA fast entrance from left to right
        editorialTl.to(
          ctaWrapEl,
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.36,
            ease: 'power4.out',
          },
          '>-0.18',
        );

        return () => {
          restoreFinalText();
        };
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="concesionarios"
      ref={sectionRef}
      className="dealership"
      aria-labelledby="dealership-heading"
    >
      {/* 2.5D Multi-Layer Twilight Showroom Stage (3573×1152) */}
      <div className="dealership-stage" aria-hidden="true">
        <div className="dealership-stage__bleed">
          <div
            ref={showroomScrollRef}
            className="dealership-layer dealership-layer--showroom"
          >
            <div className="dealership-layer__sub dealership-layer--original">
              <img
                src="/section-concesionario/section-concecionario-mask-original.webp"
                alt="Concesionario oficial McLaren iluminado al atardecer con superdeportivos en exhibición"
                width={3573}
                height={1152}
                loading="lazy"
                decoding="async"
                className="dealership-layer__img"
              />
            </div>

            <div
              ref={reflexLayerRef}
              className="dealership-layer__sub dealership-layer--reflex"
            >
              <img
                src="/section-concesionario/section-concecionario-mask-reflex.webp"
                alt=""
                width={3573}
                height={1152}
                loading="lazy"
                decoding="async"
                className="dealership-layer__img"
              />
            </div>

            <div
              ref={shadowLayerRef}
              className="dealership-layer__sub dealership-layer--shadow"
            >
              <img
                src="/section-concesionario/section-concecionario-mask-shadow.webp"
                alt=""
                width={3573}
                height={1152}
                loading="lazy"
                decoding="async"
                className="dealership-layer__img"
              />
            </div>
          </div>
        </div>

        {/* Seamless dark edge transitions & right editorial contrast scrim */}
        <div className="dealership-stage__vignette-top" />
        <div className="dealership-stage__vignette-right" />
        <div className="dealership-stage__vignette-bottom" />
      </div>

      {/* Foreground Editorial Content Grid */}
      <div className="dealership__inner">
        <div ref={contentScrollRef} className="dealership__editorial">
          <p className="dealership__eyebrow" aria-label={EYEBROW_TEXT}>
            <span className="dealership__type-slot" aria-hidden="true">
              <span className="dealership__type-ghost">{EYEBROW_TEXT}</span>
              <span ref={eyebrowLiveRef} className="dealership__type-live">
                {EYEBROW_TEXT}
              </span>
            </span>
            <span
              ref={eyebrowLineRef}
              className="dealership__eyebrow-line"
              aria-hidden="true"
            />
          </p>

          <h2
            id="dealership-heading"
            className="dealership__title"
            aria-label="Vive la experiencia McLaren."
          >
            {TITLE_LINES.map((line) => (
              <span
                key={line}
                className="dealership__title-line"
                aria-hidden="true"
              >
                {line.split(' ').map((word, wordIdx, words) => (
                  <span key={`${line}-${wordIdx}`} className="dealership__word">
                    {Array.from(word).map((ch, chIdx) => (
                      <span
                        key={`${line}-${wordIdx}-${chIdx}`}
                        className="dealership__char-slot"
                      >
                        <span className="dealership__char-ghost">{ch}</span>
                        <span className="dealership__char-live" data-char={ch}>
                          {ch}
                        </span>
                      </span>
                    ))}
                    {wordIdx < words.length - 1 ? (
                      <span className="dealership__char-space">{' '}</span>
                    ) : null}
                  </span>
                ))}
              </span>
            ))}
          </h2>

          <p className="dealership__description" aria-label={DESCRIPTION_TEXT}>
            <span
              className="dealership__type-slot dealership__type-slot--block"
              aria-hidden="true"
            >
              <span className="dealership__type-ghost">{DESCRIPTION_TEXT}</span>
              <span className="dealership__type-live">
                <span ref={descLiveRef}>{DESCRIPTION_TEXT}</span>
                <span ref={descCaretRef} className="dealership__caret" />
              </span>
            </span>
          </p>

          <div ref={ctaWrapRef} className="dealership__cta-wrap">
            <button
              type="button"
              className="pill-cta dealership__cta"
              onClick={onOpenAppointment}
            >
              Agendar una cita
            </button>
          </div>
        </div>
      </div>
    </section>
  );
});
