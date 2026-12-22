import { memo, useEffect, useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { useLanguage } from '../../i18n/languageContext';
import './DealershipSection.css';

interface DealershipSectionProps {
  readonly onOpenAppointment: () => void;
}

const UPPER_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER_ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

const stripDiacritics = (ch: string) =>
  ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export const DealershipSection = memo(function DealershipSection({
  onOpenAppointment,
}: DealershipSectionProps) {
  const { language, t } = useLanguage();
  const copy = t.dealership;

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

  const revealedRef = useRef(false);
  const copyRef = useRef(copy);
  useEffect(() => {
    copyRef.current = copy;
  }, [copy]);

  useEffect(() => {
    if (!revealedRef.current) return;
    const sectionEl = sectionRef.current;
    const eyebrowLiveEl = eyebrowLiveRef.current;
    const descLiveEl = descLiveRef.current;
    const descCaretEl = descCaretRef.current;
    if (!sectionEl || !eyebrowLiveEl || !descLiveEl) return;

    const charEls = Array.from(
      sectionEl.querySelectorAll<HTMLSpanElement>('.dealership__char-live'),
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
        const latest = copyRef.current;
        const currentCharEls = Array.from(
          sectionEl.querySelectorAll<HTMLSpanElement>('.dealership__char-live'),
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
        gsap.set(reflexEl, { opacity: 0.92 });
        gsap.set(shadowEl, { opacity: 0.45 });
        gsap.set(descCaretEl, { autoAlpha: 0 });
        gsap.set(
          [showroomEl, contentEl, eyebrowLineEl, charEls, ctaWrapEl],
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
              duration: 0.38,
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
            0.26,
          );

        const titleStartLabel = 'dealershipTitleStart';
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
              duration: 1.05,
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
      id="concesionarios"
      ref={sectionRef}
      className="dealership"
      aria-labelledby="dealership-heading"
    >
      <div className="dealership-stage" aria-hidden="true">
        <div className="dealership-stage__bleed">
          <div
            ref={showroomScrollRef}
            className="dealership-layer dealership-layer--showroom"
          >
            <div className="dealership-layer__sub dealership-layer--original">
              <img
                src="/section-concesionario/section-concecionario-mask-original.webp"
                alt={copy.imageAlt}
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

        <div className="dealership-stage__vignette-top" />
        <div className="dealership-stage__vignette-right" />
        <div className="dealership-stage__vignette-bottom" />
      </div>

      <div className="dealership__inner">
        <div ref={contentScrollRef} className="dealership__editorial">
          <p className="dealership__eyebrow" aria-label={copy.eyebrow}>
            <span className="dealership__type-slot" aria-hidden="true">
              <span className="dealership__type-ghost">{copy.eyebrow}</span>
              <span ref={eyebrowLiveRef} className="dealership__type-live">
                {copy.eyebrow}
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
            aria-label={copy.titleAria}
          >
            {copy.titleLines.map((line) => (
              <span
                key={`${language}-${line}`}
                className="dealership__title-line"
                aria-hidden="true"
              >
                {line.split(' ').map((word, wordIdx, words) => (
                  <span
                    key={`${language}-${line}-${wordIdx}`}
                    className="dealership__word"
                  >
                    {Array.from(word).map((ch, chIdx) => (
                      <span
                        key={`${language}-${line}-${wordIdx}-${chIdx}`}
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

          <p className="dealership__description" aria-label={copy.description}>
            <span
              className="dealership__type-slot dealership__type-slot--block"
              aria-hidden="true"
            >
              <span className="dealership__type-ghost">{copy.description}</span>
              <span className="dealership__type-live">
                <span ref={descLiveRef}>{copy.description}</span>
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
              {copy.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
});
