import { memo, useEffect, useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { Footer } from '../../components/Footer/Footer';
import { useLanguage } from '../../i18n/languageContext';
import type { LegalDocType } from '../../data/navigation';
import './FinalCtaSection.css';

interface FinalCtaSectionProps {
  readonly onOpenLegal: (doc: LegalDocType) => void;
  readonly onOpenTestDrive: () => void;
}

const UPPER_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER_ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

const stripDiacritics = (ch: string) =>
  ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export const FinalCtaSection = memo(function FinalCtaSection({
  onOpenLegal,
  onOpenTestDrive,
}: FinalCtaSectionProps) {
  const { language, t } = useLanguage();
  const copy = t.finale;

  const wrapperRef = useRef<HTMLDivElement>(null);

  const bgScrollRef = useRef<HTMLDivElement>(null);
  const raysScrollRef = useRef<HTMLDivElement>(null);
  const smokeScrollRef = useRef<HTMLDivElement>(null);
  const vehicleScrollRef = useRef<HTMLDivElement>(null);
  const reflexLayerRef = useRef<HTMLDivElement>(null);
  const contentScrollRef = useRef<HTMLDivElement>(null);

  const bgPointerRef = useRef<HTMLDivElement>(null);
  const raysPointerRef = useRef<HTMLDivElement>(null);
  const smokePointerRef = useRef<HTMLDivElement>(null);
  const vehiclePointerRef = useRef<HTMLDivElement>(null);

  const eyebrowLiveRef = useRef<HTMLSpanElement>(null);
  const eyebrowLineRef = useRef<HTMLSpanElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);

  const revealedRef = useRef(false);
  const copyRef = useRef(copy);
  useEffect(() => {
    copyRef.current = copy;
  }, [copy]);

  // Immediately update live characters when user switches language in the Footer!
  useEffect(() => {
    if (!revealedRef.current) return;
    const wrapperEl = wrapperRef.current;
    const eyebrowLiveEl = eyebrowLiveRef.current;
    if (!wrapperEl || !eyebrowLiveEl) return;

    const charEls = Array.from(
      wrapperEl.querySelectorAll<HTMLSpanElement>('.finale__char-live'),
    );
    charEls.forEach((el) => {
      el.textContent = el.dataset.char ?? '';
    });
    gsap.set(charEls, { autoAlpha: 1 });
    eyebrowLiveEl.textContent = copy.eyebrow;
  }, [language, copy]);

  useGSAP(
    () => {
      const wrapperEl = wrapperRef.current;
      const bgScroll = bgScrollRef.current;
      const raysScroll = raysScrollRef.current;
      const smokeScroll = smokeScrollRef.current;
      const vehicleScroll = vehicleScrollRef.current;
      const reflexEl = reflexLayerRef.current;
      const contentScroll = contentScrollRef.current;

      const bgPointer = bgPointerRef.current;
      const raysPointer = raysPointerRef.current;
      const smokePointer = smokePointerRef.current;
      const vehiclePointer = vehiclePointerRef.current;

      const eyebrowLiveEl = eyebrowLiveRef.current;
      const eyebrowLineEl = eyebrowLineRef.current;
      const ctaWrapEl = ctaWrapRef.current;

      if (
        !wrapperEl ||
        !bgScroll ||
        !raysScroll ||
        !smokeScroll ||
        !vehicleScroll ||
        !reflexEl ||
        !contentScroll ||
        !bgPointer ||
        !raysPointer ||
        !smokePointer ||
        !vehiclePointer ||
        !eyebrowLiveEl ||
        !eyebrowLineEl ||
        !ctaWrapEl
      ) {
        return;
      }

      const charEls = Array.from(
        wrapperEl.querySelectorAll<HTMLSpanElement>('.finale__char-live'),
      );

      const restoreFinalText = () => {
        const latest = copyRef.current;
        const currentCharEls = Array.from(
          wrapperEl.querySelectorAll<HTMLSpanElement>('.finale__char-live'),
        );
        currentCharEls.forEach((el) => {
          el.textContent = el.dataset.char ?? '';
        });
        eyebrowLiveEl.textContent = latest.eyebrow;
      };

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        revealedRef.current = true;
        restoreFinalText();
        gsap.set(
          [
            bgScroll,
            raysScroll,
            smokeScroll,
            vehicleScroll,
            reflexEl,
            contentScroll,
            eyebrowLineEl,
            charEls,
            ctaWrapEl,
            '.footer-reveal-line',
            '.footer-reveal-item',
          ],
          { autoAlpha: 1, clearProps: 'transform' },
        );
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapperEl,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.9,
          },
        });

        scrollTl
          .fromTo(
            bgScroll,
            { yPercent: -5, scale: 1.06 },
            { yPercent: 0, scale: 1, ease: 'none' },
            0,
          )
          .fromTo(
            raysScroll,
            { xPercent: -4, scale: 1.05, opacity: 0.62 },
            { xPercent: 0, scale: 1, opacity: 1, ease: 'none' },
            0,
          )
          .fromTo(
            smokeScroll,
            { xPercent: 4.5, yPercent: 5, opacity: 0.56 },
            { xPercent: -0.5, yPercent: 0, opacity: 0.96, ease: 'none' },
            0,
          )
          .fromTo(
            vehicleScroll,
            { xPercent: 5, scale: 1.03 },
            { xPercent: 0, scale: 1, ease: 'none' },
            0,
          )
          .fromTo(
            reflexEl,
            { opacity: 0.52 },
            { opacity: 1, ease: 'none' },
            0,
          )
          .fromTo(
            contentScroll,
            { yPercent: 6 },
            { yPercent: 0, ease: 'none' },
            0,
          );

        gsap.set(eyebrowLineEl, { scaleX: 0, autoAlpha: 0 });
        gsap.set(charEls, { autoAlpha: 0 });
        gsap.set(ctaWrapEl, { x: -48, autoAlpha: 0 });
        gsap.set('.footer-reveal-line', { scaleX: 0, autoAlpha: 0 });
        gsap.set('.footer-reveal-item', { y: 22, autoAlpha: 0 });

        eyebrowLiveEl.textContent = '';

        const finaleTl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapperEl,
            start: 'top 74%',
            once: true,
          },
          onStart: () => {
            revealedRef.current = true;
          },
        });

        const eyebrowProxy = { count: 0 };
        finaleTl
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
              duration: 0.3,
              ease: 'power2.out',
            },
            0.22,
          );

        const titleStartLabel = 'finaleTitleStart';
        finaleTl.addLabel(titleStartLabel, '>-0.06');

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
          const charDelay = index * 0.025;

          if (!alphabet || targetIdx === -1) {
            const dotDuration = 0.08;
            maxTitleSpan = Math.max(maxTitleSpan, charDelay + dotDuration);
            finaleTl.to(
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

          finaleTl.to(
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

        finaleTl.to(
          ctaWrapEl,
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.36,
            ease: 'power4.out',
          },
          `${titleStartLabel}+=${maxTitleSpan + 0.04}`,
        );

        finaleTl
          .to(
            '.footer-reveal-line',
            {
              scaleX: 1,
              autoAlpha: 1,
              duration: 0.55,
              stagger: 0.25,
              ease: 'power3.inOut',
            },
            '>-0.06',
          )
          .to(
            '.footer-reveal-item',
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.48,
              stagger: 0.08,
              ease: 'power3.out',
            },
            '<0.14',
          );

        // Interactive 3D Cursor Depth Parallax on all 6 background layers (mouse/pen pointers)
        const bgX = gsap.quickTo(bgPointer, 'x', {
          duration: 0.75,
          ease: 'power3.out',
        });
        const bgY = gsap.quickTo(bgPointer, 'y', {
          duration: 0.75,
          ease: 'power3.out',
        });
        const raysX = gsap.quickTo(raysPointer, 'x', {
          duration: 0.7,
          ease: 'power3.out',
        });
        const raysY = gsap.quickTo(raysPointer, 'y', {
          duration: 0.7,
          ease: 'power3.out',
        });
        const smokeX = gsap.quickTo(smokePointer, 'x', {
          duration: 0.85,
          ease: 'power3.out',
        });
        const smokeY = gsap.quickTo(smokePointer, 'y', {
          duration: 0.85,
          ease: 'power3.out',
        });
        const vehicleX = gsap.quickTo(vehiclePointer, 'x', {
          duration: 0.65,
          ease: 'power3.out',
        });
        const vehicleY = gsap.quickTo(vehiclePointer, 'y', {
          duration: 0.65,
          ease: 'power3.out',
        });
        const vehicleRotY = gsap.quickTo(vehiclePointer, 'rotationY', {
          duration: 0.7,
          ease: 'power3.out',
        });
        const vehicleRotX = gsap.quickTo(vehiclePointer, 'rotationX', {
          duration: 0.7,
          ease: 'power3.out',
        });

        const onPointerMove = (event: PointerEvent) => {
          if (event.pointerType === 'touch') return;
          const rect = wrapperEl.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) return;

          const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

          bgX(nx * -16);
          bgY(ny * -8);
          raysX(nx * -34);
          raysY(ny * -16);
          smokeX(nx * 44);
          smokeY(ny * -18);
          vehicleX(nx * 28);
          vehicleY(ny * 10);
          vehicleRotY(nx * 4);
          vehicleRotX(ny * -2.4);
        };

        const onPointerLeave = () => {
          bgX(0);
          bgY(0);
          raysX(0);
          raysY(0);
          smokeX(0);
          smokeY(0);
          vehicleX(0);
          vehicleY(0);
          vehicleRotY(0);
          vehicleRotX(0);
        };

        wrapperEl.addEventListener('pointermove', onPointerMove, {
          passive: true,
        });
        wrapperEl.addEventListener('pointerleave', onPointerLeave, {
          passive: true,
        });

        return () => {
          restoreFinalText();
          wrapperEl.removeEventListener('pointermove', onPointerMove);
          wrapperEl.removeEventListener('pointerleave', onPointerLeave);
        };
      });
    },
    { scope: wrapperRef },
  );

  return (
    <div id="finale-section" ref={wrapperRef} className="finale">
      <div className="finale-stage" aria-hidden="true">
        <div className="finale-stage__bleed">
          <div ref={bgScrollRef} className="finale-layer finale-layer--bg">
            <div ref={bgPointerRef} className="finale-layer__plane">
              <img
                src="/section-footer/mask-1.webp"
                alt=""
                width={3406}
                height={1216}
                loading="lazy"
                decoding="async"
                className="finale-layer__img"
              />
            </div>
          </div>

          <div ref={raysScrollRef} className="finale-layer finale-layer--rays">
            <div ref={raysPointerRef} className="finale-layer__plane">
              <img
                src="/section-footer/mask-2.webp"
                alt=""
                width={3406}
                height={1216}
                loading="lazy"
                decoding="async"
                className="finale-layer__img"
              />
            </div>
          </div>

          <div
            ref={smokeScrollRef}
            className="finale-layer finale-layer--smoke"
          >
            <div ref={smokePointerRef} className="finale-layer__plane">
              <img
                src="/section-footer/mask-3.webp"
                alt=""
                width={3406}
                height={1216}
                loading="lazy"
                decoding="async"
                className="finale-layer__img"
              />
            </div>
          </div>

          <div
            ref={vehicleScrollRef}
            className="finale-layer finale-layer--vehicle"
          >
            <div
              ref={vehiclePointerRef}
              className="finale-layer__plane finale-layer__plane--3d"
            >
              <div
                ref={reflexLayerRef}
                className="finale-layer__sub finale-layer--reflex"
              >
                <img
                  src="/section-footer/mask-6.webp"
                  alt=""
                  width={3406}
                  height={1216}
                  loading="lazy"
                  decoding="async"
                  className="finale-layer__img"
                />
              </div>

              <div className="finale-layer__sub finale-layer--shadow">
                <img
                  src="/section-footer/mask-4.webp"
                  alt=""
                  width={3406}
                  height={1216}
                  loading="lazy"
                  decoding="async"
                  className="finale-layer__img"
                />
              </div>

              <div className="finale-layer__sub finale-layer--car">
                <img
                  src="/section-footer/mask-5.webp"
                  alt={copy.carAlt}
                  width={3406}
                  height={1216}
                  loading="lazy"
                  decoding="async"
                  className="finale-layer__img"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="finale-stage__vignette-top" />
        <div className="finale-stage__vignette-left" />
        <div className="finale-stage__vignette-bottom" />
      </div>

      <div className="finale__shell">
        <section
          id="reservar"
          className="finale__cta-section"
          aria-labelledby="finale-heading"
        >
          <div className="finale__inner">
            <div ref={contentScrollRef} className="finale__editorial">
              <p className="finale__eyebrow" aria-label={copy.eyebrow}>
                <span className="finale__type-slot" aria-hidden="true">
                  <span className="finale__type-ghost">{copy.eyebrow}</span>
                  <span ref={eyebrowLiveRef} className="finale__type-live">
                    {copy.eyebrow}
                  </span>
                </span>
                <span
                  ref={eyebrowLineRef}
                  className="finale__eyebrow-line"
                  aria-hidden="true"
                />
              </p>

              <h2
                id="finale-heading"
                className="finale__title"
                aria-label={copy.titleAria}
              >
                {copy.titleLines.map((line) => (
                  <span
                    key={`${language}-${line}`}
                    className="finale__title-line"
                    aria-hidden="true"
                  >
                    {line.split(' ').map((word, wordIdx, words) => (
                      <span
                        key={`${language}-${line}-${wordIdx}`}
                        className="finale__word"
                      >
                        {Array.from(word).map((ch, chIdx) => (
                          <span
                            key={`${language}-${line}-${wordIdx}-${chIdx}`}
                            className="finale__char-slot"
                          >
                            <span className="finale__char-ghost">{ch}</span>
                            <span
                              className="finale__char-live"
                              data-char={ch}
                            >
                              {ch}
                            </span>
                          </span>
                        ))}
                        {wordIdx < words.length - 1 ? (
                          <span className="finale__char-space">{' '}</span>
                        ) : null}
                      </span>
                    ))}
                  </span>
                ))}
              </h2>

              <div ref={ctaWrapRef} className="finale__cta-wrap">
                <button
                  type="button"
                  className="pill-cta finale__cta"
                  onClick={onOpenTestDrive}
                >
                  {copy.cta}
                </button>
              </div>
            </div>
          </div>
        </section>

        <Footer onOpenLegal={onOpenLegal} />
      </div>
    </div>
  );
});
