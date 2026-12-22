import { memo, useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import './TechSection.css';

const UPPER_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER_ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

const EYEBROW_TEXT = 'TECNOLOGÍA AVANZADA';
const TITLE_TEXT = 'Control total.';
const DESCRIPTION_TEXT =
  'Una experiencia de conducción más conectada, intuitiva y envolvente, con la última tecnología de McLaren.';

export const TechSection = memo(function TechSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgScrollRef = useRef<HTMLDivElement>(null);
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
      const contentEl = contentScrollRef.current;
      const eyebrowLiveEl = eyebrowLiveRef.current;
      const eyebrowLineEl = eyebrowLineRef.current;
      const descLiveEl = descLiveRef.current;
      const descCaretEl = descCaretRef.current;
      const ctaWrapEl = ctaWrapRef.current;

      if (
        !sectionEl ||
        !bgEl ||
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
        sectionEl.querySelectorAll<HTMLSpanElement>('.tech__char-live'),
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
          [bgEl, contentEl, eyebrowLineEl, charEls, ctaWrapEl],
          { autoAlpha: 1, clearProps: 'transform' },
        );
      });

      // Smooth cockpit depth parallax + Hero-style editorial choreography
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Cockpit background & content parallax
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
            { yPercent: -5, scale: 1.06 },
            { yPercent: 5, scale: 1.01, ease: 'none' },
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
              duration: 0.36,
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
            0.24,
          );

        // H2 letter-by-letter A -> Z decode
        const titleStartLabel = 'techTitleStart';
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
      id="tecnologia"
      ref={sectionRef}
      className="tech"
      aria-labelledby="tech-heading"
    >
      {/* Full-Bleed Cockpit Background Stage */}
      <div className="tech-stage" aria-hidden="true">
        <div className="tech-stage__bleed">
          <div ref={bgScrollRef} className="tech-stage__plane">
            <img
              src="/section-tech/section-tech.webp"
              alt="Interior del puesto de conducción del McLaren 750S con volante en Alcantara, cuadro digital y pantalla central"
              width={3472}
              height={1184}
              loading="lazy"
              decoding="async"
              className="tech-stage__img"
            />
          </div>
        </div>

        {/* Seamless vertical transitions & left editorial contrast scrim */}
        <div className="tech-stage__vignette-top" />
        <div className="tech-stage__vignette-left" />
        <div className="tech-stage__vignette-bottom" />
      </div>

      {/* Foreground Editorial Content Grid */}
      <div className="tech__inner">
        <div ref={contentScrollRef} className="tech__editorial">
          <p className="tech__eyebrow" aria-label={EYEBROW_TEXT}>
            <span className="tech__type-slot" aria-hidden="true">
              <span className="tech__type-ghost">{EYEBROW_TEXT}</span>
              <span ref={eyebrowLiveRef} className="tech__type-live">
                {EYEBROW_TEXT}
              </span>
            </span>
            <span
              ref={eyebrowLineRef}
              className="tech__eyebrow-line"
              aria-hidden="true"
            />
          </p>

          <h2 id="tech-heading" className="tech__title" aria-label={TITLE_TEXT}>
            <span className="tech__title-line" aria-hidden="true">
              {Array.from(TITLE_TEXT).map((ch, idx) =>
                ch === ' ' ? (
                  <span key={`tech-${idx}`} className="tech__char-space">
                    {' '}
                  </span>
                ) : (
                  <span key={`tech-${idx}`} className="tech__char-slot">
                    <span className="tech__char-ghost">{ch}</span>
                    <span className="tech__char-live" data-char={ch}>
                      {ch}
                    </span>
                  </span>
                ),
              )}
            </span>
          </h2>

          <p className="tech__description" aria-label={DESCRIPTION_TEXT}>
            <span
              className="tech__type-slot tech__type-slot--block"
              aria-hidden="true"
            >
              <span className="tech__type-ghost">{DESCRIPTION_TEXT}</span>
              <span className="tech__type-live">
                <span ref={descLiveRef}>{DESCRIPTION_TEXT}</span>
                <span ref={descCaretRef} className="tech__caret" />
              </span>
            </span>
          </p>

          <div ref={ctaWrapRef} className="tech__cta-wrap">
            <a href="#galeria" className="pill-cta tech__cta">
              Conocer la tecnología
            </a>
          </div>
        </div>
      </div>
    </section>
  );
});
