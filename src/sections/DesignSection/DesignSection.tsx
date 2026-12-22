import { memo, useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import './DesignSection.css';

const UPPER_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER_ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

const EYEBROW_TEXT = 'DISEÑO ICÓNICO';
const TITLE_LINES = ['Forma que', 'impulsa.'] as const;
const DESCRIPTION_TEXT =
  'Cada curva del 750S está diseñada para maximizar el flujo de aire, reducir el peso y llevar el rendimiento al siguiente nivel.';

export const DesignSection = memo(function DesignSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgScrollRef = useRef<HTMLDivElement>(null);
  const smokeScrollRef = useRef<HTMLDivElement>(null);
  const vehicleScrollRef = useRef<HTMLDivElement>(null);
  const contentScrollRef = useRef<HTMLDivElement>(null);

  const eyebrowLiveRef = useRef<HTMLSpanElement>(null);
  const eyebrowLineRef = useRef<HTMLSpanElement>(null);
  const descLiveRef = useRef<HTMLSpanElement>(null);
  const descCaretRef = useRef<HTMLSpanElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      const bgEl = bgScrollRef.current;
      const smokeEl = smokeScrollRef.current;
      const vehicleEl = vehicleScrollRef.current;
      const contentEl = contentScrollRef.current;
      const eyebrowLiveEl = eyebrowLiveRef.current;
      const eyebrowLineEl = eyebrowLineRef.current;
      const descLiveEl = descLiveRef.current;
      const descCaretEl = descCaretRef.current;
      const ctaWrapEl = ctaWrapRef.current;

      if (
        !sectionEl ||
        !bgEl ||
        !smokeEl ||
        !vehicleEl ||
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
        sectionEl.querySelectorAll<HTMLSpanElement>('.design__char-live'),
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
        gsap.set(descCaretEl, { autoAlpha: 0 });
        gsap.set(
          [bgEl, smokeEl, vehicleEl, contentEl, eyebrowLineEl, charEls, ctaWrapEl],
          { autoAlpha: 1, clearProps: 'transform' },
        );
      });

      // Full 2.5D ScrollTrigger parallax + Hero-style editorial choreography
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Scroll-scrubbed 2.5D depth across all 4 studio layers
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
            bgEl,
            { yPercent: -6, scale: 1.06 },
            { yPercent: 6, scale: 1.01, ease: 'none' },
            0,
          )
          .fromTo(
            smokeEl,
            { xPercent: -6, yPercent: 3, opacity: 0.55 },
            { xPercent: 4.5, yPercent: -3, opacity: 0.92, ease: 'none' },
            0,
          )
          .fromTo(
            vehicleEl,
            { xPercent: -5.5, scale: 1.03 },
            { xPercent: 3.5, scale: 1, ease: 'none' },
            0,
          )
          .fromTo(
            contentEl,
            { yPercent: 7 },
            { yPercent: -5, ease: 'none' },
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
            start: 'top 72%',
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
              duration: 0.34,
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
            0.22,
          );

        // H2 letter-by-letter A -> Z decode
        const titleStartLabel = 'designTitleStart';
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
          const charDelay = index * 0.032;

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
          const cycleDuration = Math.min(0.42, 0.16 + targetIdx * 0.011);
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
              duration: 1.1,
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
      id="diseno"
      ref={sectionRef}
      className="design"
      aria-labelledby="design-heading"
    >
      {/* 2.5D Multi-Layer Wind-Tunnel Visual Stage */}
      <div className="design-stage" aria-hidden="true">
        <div className="design-stage__bleed">
          {/* Layer 1: Dark architectural hangar & diagonal orange beam */}
          <div ref={bgScrollRef} className="design-layer design-layer--bg">
            <img
              src="/section-diseno/section-scroll-background.webp"
              alt=""
              width={3208}
              height={1280}
              loading="lazy"
              decoding="async"
              className="design-layer__img"
            />
          </div>

          {/* Layer 2: Aerodynamic airflow smoke & ground shadow */}
          <div
            ref={smokeScrollRef}
            className="design-layer design-layer--smoke"
          >
            <img
              src="/section-diseno/section-scroll-shadow-smoke.webp"
              alt=""
              width={3208}
              height={1280}
              loading="lazy"
              decoding="async"
              className="design-layer__img"
            />
          </div>

          {/* Layers 3–4: Synchronized McLaren 750S front nose + wet floor reflection */}
          <div
            ref={vehicleScrollRef}
            className="design-layer design-layer--vehicle"
          >
            <div className="design-layer__sub design-layer--reflex">
              <img
                src="/section-diseno/section-scroll-reflex.webp"
                alt=""
                width={3208}
                height={1280}
                loading="lazy"
                decoding="async"
                className="design-layer__img"
              />
            </div>

            <div className="design-layer__sub design-layer--car">
              <img
                src="/section-diseno/section-scroll-car.webp"
                alt="Detalle aerodinámico frontal del McLaren 750S en naranja papaya"
                width={3208}
                height={1280}
                loading="lazy"
                decoding="async"
                className="design-layer__img"
              />
            </div>
          </div>
        </div>

        {/* Seamless dark transitions & right-column contrast fade */}
        <div className="design-stage__vignette-top" />
        <div className="design-stage__vignette-right" />
        <div className="design-stage__vignette-bottom" />
      </div>

      {/* Foreground Editorial Content Grid */}
      <div className="design__inner">
        <div ref={contentScrollRef} className="design__editorial">
          <p className="design__eyebrow" aria-label={EYEBROW_TEXT}>
            <span className="design__type-slot" aria-hidden="true">
              <span className="design__type-ghost">{EYEBROW_TEXT}</span>
              <span ref={eyebrowLiveRef} className="design__type-live">
                {EYEBROW_TEXT}
              </span>
            </span>
            <span
              ref={eyebrowLineRef}
              className="design__eyebrow-line"
              aria-hidden="true"
            />
          </p>

          <h2
            id="design-heading"
            className="design__title"
            aria-label="Forma que impulsa."
          >
            {TITLE_LINES.map((line) => (
              <span key={line} className="design__title-line" aria-hidden="true">
                {Array.from(line).map((ch, idx) =>
                  ch === ' ' ? (
                    <span
                      key={`${line}-${idx}`}
                      className="design__char-space"
                    >
                      {' '}
                    </span>
                  ) : (
                    <span
                      key={`${line}-${idx}`}
                      className="design__char-slot"
                    >
                      <span className="design__char-ghost">{ch}</span>
                      <span className="design__char-live" data-char={ch}>
                        {ch}
                      </span>
                    </span>
                  ),
                )}
              </span>
            ))}
          </h2>

          <p className="design__description" aria-label={DESCRIPTION_TEXT}>
            <span
              className="design__type-slot design__type-slot--block"
              aria-hidden="true"
            >
              <span className="design__type-ghost">{DESCRIPTION_TEXT}</span>
              <span className="design__type-live">
                <span ref={descLiveRef}>{DESCRIPTION_TEXT}</span>
                <span ref={descCaretRef} className="design__caret" />
              </span>
            </span>
          </p>

          <div ref={ctaWrapRef} className="design__cta-wrap">
            <a href="#tecnologia" className="pill-cta design__cta">
              Explorar diseño
            </a>
          </div>
        </div>
      </div>
    </section>
  );
});
