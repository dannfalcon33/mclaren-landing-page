import { memo, useEffect, useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { useLanguage } from '../../i18n/languageContext';
import './DesignSection.css';

const UPPER_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER_ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

const stripDiacritics = (ch: string) =>
  ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export const DesignSection = memo(function DesignSection() {
  const { language, t } = useLanguage();
  const copy = t.design;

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

  const revealedRef = useRef(false);
  const copyRef = useRef(copy);
  useEffect(() => {
    copyRef.current = copy;
  }, [copy]);

  // Sync text cleanly when toggling language after section has already revealed
  useEffect(() => {
    if (!revealedRef.current) return;
    const sectionEl = sectionRef.current;
    const eyebrowLiveEl = eyebrowLiveRef.current;
    const descLiveEl = descLiveRef.current;
    const descCaretEl = descCaretRef.current;
    if (!sectionEl || !eyebrowLiveEl || !descLiveEl) return;

    const charEls = Array.from(
      sectionEl.querySelectorAll<HTMLSpanElement>('.design__char-live'),
    );
    charEls.forEach((el) => {
      el.textContent = el.dataset.char ?? '';
    });
    gsap.set(charEls, { autoAlpha: 1 });
    eyebrowLiveEl.textContent = copy.eyebrow;
    descLiveEl.textContent = copy.description;
    if (descCaretEl) gsap.set(descCaretEl, { autoAlpha: 0 });
  }, [language, copy]);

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
        const latest = copyRef.current;
        const currentCharEls = Array.from(
          sectionEl.querySelectorAll<HTMLSpanElement>('.design__char-live'),
        );
        currentCharEls.forEach((el) => {
          el.textContent = el.dataset.char ?? '';
        });
        eyebrowLiveEl.textContent = latest.eyebrow;
        descLiveEl.textContent = latest.description;
      };

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        revealedRef.current = true;
        restoreFinalText();
        gsap.set(descCaretEl, { autoAlpha: 0 });
        gsap.set(
          [
            bgEl,
            smokeEl,
            vehicleEl,
            contentEl,
            eyebrowLineEl,
            charEls,
            ctaWrapEl,
          ],
          { autoAlpha: 1, clearProps: 'transform' },
        );
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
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
          onStart: () => {
            revealedRef.current = true;
          },
        });

        const eyebrowProxy = { count: 0 };
        editorialTl
          .to(
            eyebrowProxy,
            {
              count: 1,
              duration: 0.34,
              ease: 'none',
              onUpdate: () => {
                const txt = copyRef.current.eyebrow;
                eyebrowLiveEl.textContent = txt.slice(
                  0,
                  Math.round(eyebrowProxy.count * txt.length),
                );
              },
              onComplete: () => {
                eyebrowLiveEl.textContent = copyRef.current.eyebrow;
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

        const titleStartLabel = 'designTitleStart';
        editorialTl.addLabel(titleStartLabel, '>-0.08');

        let maxTitleSpan = 0;

        charEls.forEach((charEl, index) => {
          const targetChar = charEl.dataset.char ?? '';
          const baseChar = stripDiacritics(targetChar);
          const upperIdx = UPPER_ALPHABET.indexOf(baseChar);
          const lowerIdx = LOWER_ALPHABET.indexOf(baseChar);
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
                charEl.textContent = charEl.dataset.char ?? targetChar;
              },
            },
            `${titleStartLabel}+=${charDelay}`,
          );
        });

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
              count: 1,
              duration: 1.1,
              ease: 'none',
              onUpdate: () => {
                const txt = copyRef.current.description;
                descLiveEl.textContent = txt.slice(
                  0,
                  Math.round(descProxy.count * txt.length),
                );
              },
              onComplete: () => {
                descLiveEl.textContent = copyRef.current.description;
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
      <div className="design-stage" aria-hidden="true">
        <div className="design-stage__bleed">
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
                alt={copy.carAlt}
                width={3208}
                height={1280}
                loading="lazy"
                decoding="async"
                className="design-layer__img"
              />
            </div>
          </div>
        </div>

        <div className="design-stage__vignette-top" />
        <div className="design-stage__vignette-right" />
        <div className="design-stage__vignette-bottom" />
      </div>

      <div className="design__inner">
        <div ref={contentScrollRef} className="design__editorial">
          <p className="design__eyebrow" aria-label={copy.eyebrow}>
            <span className="design__type-slot" aria-hidden="true">
              <span className="design__type-ghost">{copy.eyebrow}</span>
              <span ref={eyebrowLiveRef} className="design__type-live">
                {copy.eyebrow}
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
            aria-label={copy.titleAria}
          >
            {copy.titleLines.map((line) => (
              <span
                key={`${language}-${line}`}
                className="design__title-line"
                aria-hidden="true"
              >
                {Array.from(line).map((ch, idx) =>
                  ch === ' ' ? (
                    <span
                      key={`${language}-${line}-${idx}`}
                      className="design__char-space"
                    >
                      {' '}
                    </span>
                  ) : (
                    <span
                      key={`${language}-${line}-${idx}`}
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

          <p className="design__description" aria-label={copy.description}>
            <span
              className="design__type-slot design__type-slot--block"
              aria-hidden="true"
            >
              <span className="design__type-ghost">{copy.description}</span>
              <span className="design__type-live">
                <span ref={descLiveRef}>{copy.description}</span>
                <span ref={descCaretRef} className="design__caret" />
              </span>
            </span>
          </p>

          <div ref={ctaWrapRef} className="design__cta-wrap">
            <a href="#tecnologia" className="pill-cta design__cta">
              {copy.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
});
