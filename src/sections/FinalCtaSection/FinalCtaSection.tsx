import { memo, useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { Footer } from '../../components/Footer/Footer';
import type { LegalDocType } from '../../data/navigation';
import './FinalCtaSection.css';

interface FinalCtaSectionProps {
  readonly onOpenLegal: (doc: LegalDocType) => void;
  readonly onOpenTestDrive: () => void;
}

const UPPER_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER_ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

const EYEBROW_TEXT = 'McLAREN 750S';
const TITLE_LINES = ['El límite', 'es solo el comienzo.'] as const;

const stripDiacritics = (ch: string) =>
  ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export const FinalCtaSection = memo(function FinalCtaSection({
  onOpenLegal,
  onOpenTestDrive,
}: FinalCtaSectionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Scroll-parallax outer wrappers (owned exclusively by ScrollTrigger)
  const bgScrollRef = useRef<HTMLDivElement>(null);
  const raysScrollRef = useRef<HTMLDivElement>(null);
  const smokeScrollRef = useRef<HTMLDivElement>(null);
  const vehicleScrollRef = useRef<HTMLDivElement>(null);
  const reflexLayerRef = useRef<HTMLDivElement>(null);
  const contentScrollRef = useRef<HTMLDivElement>(null);

  // 3D pointer-parallax inner wrappers (owned exclusively by gsap.quickTo)
  const bgPointerRef = useRef<HTMLDivElement>(null);
  const raysPointerRef = useRef<HTMLDivElement>(null);
  const smokePointerRef = useRef<HTMLDivElement>(null);
  const vehiclePointerRef = useRef<HTMLDivElement>(null);

  // Editorial choreography refs
  const eyebrowLiveRef = useRef<HTMLSpanElement>(null);
  const eyebrowLineRef = useRef<HTMLSpanElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    (_context, contextSafe) => {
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
        charEls.forEach((el) => {
          el.textContent = el.dataset.char ?? '';
        });
        eyebrowLiveEl.textContent = EYEBROW_TEXT;
      };

      const mm = gsap.matchMedia();

      // Static accessible final layout when reduced motion is preferred
      mm.add('(prefers-reduced-motion: reduce)', () => {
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

      // Full 6-layer 2.5D scroll + 3D cursor parallax + Hero-style editorial & footer stagger
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Scroll-scrubbed depth across all 6 studio layers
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

        // 2. Hero-style editorial choreography + Footer items appearing one by one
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
        });

        // Eyebrow typewriter + trailing hairline
        const eyebrowProxy = { count: 0 };
        finaleTl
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
              duration: 0.3,
              ease: 'power2.out',
            },
            0.22,
          );

        // Heading letter-by-letter A -> Z decode (supporting Spanish accents like í)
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
                charEl.textContent = targetChar;
              },
            },
            `${titleStartLabel}+=${charDelay}`,
          );
        });

        // CTA enters rapidly from left to right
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

        // Footer divider lines + elements appear one by one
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

        // 3. Interactive 3D Cursor Depth Parallax on all 6 background layers (desktop pointers)
        const finePointerQuery = window.matchMedia(
          '(hover: hover) and (pointer: fine)',
        );

        if (finePointerQuery.matches && contextSafe) {
          const bgX = gsap.quickTo(bgPointer, 'x', {
            duration: 0.9,
            ease: 'power3.out',
          });
          const bgY = gsap.quickTo(bgPointer, 'y', {
            duration: 0.9,
            ease: 'power3.out',
          });
          const raysX = gsap.quickTo(raysPointer, 'x', {
            duration: 0.85,
            ease: 'power3.out',
          });
          const raysY = gsap.quickTo(raysPointer, 'y', {
            duration: 0.85,
            ease: 'power3.out',
          });
          const smokeX = gsap.quickTo(smokePointer, 'x', {
            duration: 1.0,
            ease: 'power3.out',
          });
          const smokeY = gsap.quickTo(smokePointer, 'y', {
            duration: 1.0,
            ease: 'power3.out',
          });
          const vehicleX = gsap.quickTo(vehiclePointer, 'x', {
            duration: 0.72,
            ease: 'power3.out',
          });
          const vehicleY = gsap.quickTo(vehiclePointer, 'y', {
            duration: 0.72,
            ease: 'power3.out',
          });
          const vehicleRotY = gsap.quickTo(vehiclePointer, 'rotationY', {
            duration: 0.78,
            ease: 'power3.out',
          });
          const vehicleRotX = gsap.quickTo(vehiclePointer, 'rotationX', {
            duration: 0.78,
            ease: 'power3.out',
          });

          const onPointerMove = contextSafe((event: PointerEvent) => {
            const rect = wrapperEl.getBoundingClientRect();
            const nx = (event.clientX - rect.left) / rect.width - 0.5;
            const ny = (event.clientY - rect.top) / rect.height - 0.5;

            bgX(nx * -12);
            bgY(ny * -6);
            raysX(nx * -26);
            raysY(ny * -12);
            smokeX(nx * 30);
            smokeY(ny * -14);
            vehicleX(nx * 20);
            vehicleY(ny * 8);
            vehicleRotY(nx * 2.4);
            vehicleRotX(ny * -1.4);
          });

          const onPointerLeave = contextSafe(() => {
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
          });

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
        }

        return () => {
          restoreFinalText();
        };
      });
    },
    { scope: wrapperRef },
  );

  return (
    <div id="finale-section" ref={wrapperRef} className="finale">
      {/* Shared 6-Layer 3D Atmospheric Stage (CTA + Footer) */}
      <div className="finale-stage" aria-hidden="true">
        <div className="finale-stage__bleed">
          {/* Mask 1: Wet asphalt studio horizon */}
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

          {/* Mask 2: Volumetric golden-papaya spotlight rays & mist */}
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

          {/* Mask 3: Billowing fiery Papaya smoke plumes */}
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

          {/* Masks 6, 4 & 5: Synchronized Wet Reflection + Contact Shadow + McLaren 750S */}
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
                  alt="McLaren 750S naranja papaya vista tres cuartos trasera envuelto en humo luminoso"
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

        {/* Seamless vertical transitions & left editorial contrast scrim */}
        <div className="finale-stage__vignette-top" />
        <div className="finale-stage__vignette-left" />
        <div className="finale-stage__vignette-bottom" />
      </div>

      {/* Unified Foreground Shell: Section 6 CTA + Integrated Footer */}
      <div className="finale__shell">
        <section
          id="reservar"
          className="finale__cta-section"
          aria-labelledby="finale-heading"
        >
          <div className="finale__inner">
            <div ref={contentScrollRef} className="finale__editorial">
              <p className="finale__eyebrow" aria-label={EYEBROW_TEXT}>
                <span className="finale__type-slot" aria-hidden="true">
                  <span className="finale__type-ghost">{EYEBROW_TEXT}</span>
                  <span ref={eyebrowLiveRef} className="finale__type-live">
                    {EYEBROW_TEXT}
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
                aria-label="El límite es solo el comienzo."
              >
                {TITLE_LINES.map((line) => (
                  <span
                    key={line}
                    className="finale__title-line"
                    aria-hidden="true"
                  >
                    {line.split(' ').map((word, wordIdx, words) => (
                      <span
                        key={`${line}-${wordIdx}`}
                        className="finale__word"
                      >
                        {Array.from(word).map((ch, chIdx) => (
                          <span
                            key={`${line}-${wordIdx}-${chIdx}`}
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
                  Reservar Prueba de Manejo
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
