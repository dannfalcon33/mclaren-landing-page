import { memo, useEffect, useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { useLanguage } from '../../i18n/languageContext';
import './TechSection.css';

const UPPER_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER_ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

const stripDiacritics = (ch: string) =>
  ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export const TechSection = memo(function TechSection() {
  const { language, t } = useLanguage();
  const copy = t.tech;

  const sectionRef = useRef<HTMLElement>(null);
  const bgScrollRef = useRef<HTMLDivElement>(null);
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
      sectionEl.querySelectorAll<HTMLSpanElement>('.tech__char-live'),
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
        const latest = copyRef.current;
        const currentCharEls = Array.from(
          sectionEl.querySelectorAll<HTMLSpanElement>('.tech__char-live'),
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
          [bgEl, contentEl, eyebrowLineEl, charEls, ctaWrapEl],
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
              duration: 0.36,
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
            0.24,
          );

        const titleStartLabel = 'techTitleStart';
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
      id="tecnologia"
      ref={sectionRef}
      className="tech"
      aria-labelledby="tech-heading"
    >
      <div className="tech-stage" aria-hidden="true">
        <div className="tech-stage__bleed">
          <div ref={bgScrollRef} className="tech-stage__plane">
            <img
              src="/section-tech/section-tech.webp"
              alt={copy.imageAlt}
              width={3472}
              height={1184}
              loading="lazy"
              decoding="async"
              className="tech-stage__img"
            />
          </div>
        </div>

        <div className="tech-stage__vignette-top" />
        <div className="tech-stage__vignette-left" />
        <div className="tech-stage__vignette-bottom" />
      </div>

      <div className="tech__inner">
        <div ref={contentScrollRef} className="tech__editorial">
          <p className="tech__eyebrow" aria-label={copy.eyebrow}>
            <span className="tech__type-slot" aria-hidden="true">
              <span className="tech__type-ghost">{copy.eyebrow}</span>
              <span ref={eyebrowLiveRef} className="tech__type-live">
                {copy.eyebrow}
              </span>
            </span>
            <span
              ref={eyebrowLineRef}
              className="tech__eyebrow-line"
              aria-hidden="true"
            />
          </p>

          <h2 id="tech-heading" className="tech__title" aria-label={copy.title}>
            <span className="tech__title-line" aria-hidden="true">
              {Array.from(copy.title).map((ch, idx) =>
                ch === ' ' ? (
                  <span
                    key={`${language}-tech-${idx}`}
                    className="tech__char-space"
                  >
                    {' '}
                  </span>
                ) : (
                  <span
                    key={`${language}-tech-${idx}`}
                    className="tech__char-slot"
                  >
                    <span className="tech__char-ghost">{ch}</span>
                    <span className="tech__char-live" data-char={ch}>
                      {ch}
                    </span>
                  </span>
                ),
              )}
            </span>
          </h2>

          <p className="tech__description" aria-label={copy.description}>
            <span
              className="tech__type-slot tech__type-slot--block"
              aria-hidden="true"
            >
              <span className="tech__type-ghost">{copy.description}</span>
              <span className="tech__type-live">
                <span ref={descLiveRef}>{copy.description}</span>
                <span ref={descCaretRef} className="tech__caret" />
              </span>
            </span>
          </p>

          <div ref={ctaWrapRef} className="tech__cta-wrap">
            <a href="#galeria" className="pill-cta tech__cta">
              {copy.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
});
