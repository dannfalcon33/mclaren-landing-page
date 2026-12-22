import { memo, useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap';
import './HeroSection.css';

interface HeroMetric {
  readonly value: string;
  readonly unit: string;
  readonly label: string;
}

interface TitleLine {
  readonly text: string;
  readonly accent?: boolean;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const EYEBROW_TEXT = '750S';
const DESCRIPTION_TEXT =
  'El McLaren 750S redefine el rendimiento, con una combinación perfecta de potencia, ligereza y diseño de vanguardia.';

const TITLE_LINES: readonly TitleLine[] = [
  { text: 'LIGHTER.' },
  { text: 'FASTER.' },
  { text: 'MORE EXHILARATING.', accent: true },
];

const HERO_METRICS: readonly HeroMetric[] = [
  { value: '750', unit: 'PS', label: 'MAX POWER' },
  { value: '2.8', unit: 's', label: '0–100 km/h' },
  { value: '332', unit: 'km/h', label: 'TOP SPEED' },
];

export const HeroSection = memo(function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Separated compositor planes so entrance and scroll never collide
  const curtainRef = useRef<HTMLDivElement>(null);
  const videoScrollRef = useRef<HTMLDivElement>(null);
  const videoIntroRef = useRef<HTMLDivElement>(null);
  const contentScrollRef = useRef<HTMLDivElement>(null);
  const footerScrollRef = useRef<HTMLDivElement>(null);

  // Typewriter & cursor refs
  const eyebrowLineRef = useRef<HTMLSpanElement>(null);
  const eyebrowLiveRef = useRef<HTMLSpanElement>(null);
  const descriptionLiveRef = useRef<HTMLSpanElement>(null);
  const descriptionCaretRef = useRef<HTMLSpanElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const scrollDotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      videoEl.pause();
    }
  }, []);

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      const curtainEl = curtainRef.current;
      const videoScroll = videoScrollRef.current;
      const videoIntro = videoIntroRef.current;
      const contentScroll = contentScrollRef.current;
      const footerScroll = footerScrollRef.current;
      const eyebrowLineEl = eyebrowLineRef.current;
      const eyebrowLiveEl = eyebrowLiveRef.current;
      const descLiveEl = descriptionLiveRef.current;
      const descCaretEl = descriptionCaretRef.current;
      const ctaWrapEl = ctaWrapRef.current;
      const scrollDotEl = scrollDotRef.current;

      if (
        !sectionEl ||
        !curtainEl ||
        !videoScroll ||
        !videoIntro ||
        !contentScroll ||
        !footerScroll ||
        !eyebrowLineEl ||
        !eyebrowLiveEl ||
        !descLiveEl ||
        !descCaretEl ||
        !ctaWrapEl
      ) {
        return;
      }

      const charEls = Array.from(
        sectionEl.querySelectorAll<HTMLSpanElement>('.hero__char-live'),
      );

      const restoreFinalText = () => {
        charEls.forEach((el) => {
          el.textContent = el.dataset.char ?? '';
        });
        eyebrowLiveEl.textContent = EYEBROW_TEXT;
        descLiveEl.textContent = DESCRIPTION_TEXT;
      };

      const mm = gsap.matchMedia();

      // Accessible static final layout when reduced motion is preferred
      mm.add('(prefers-reduced-motion: reduce)', () => {
        restoreFinalText();
        gsap.set(curtainEl, { autoAlpha: 0 });
        gsap.set(descCaretEl, { autoAlpha: 0 });
        gsap.set(
          [
            videoIntro,
            eyebrowLineEl,
            charEls,
            ctaWrapEl,
            '.hero-feature-item',
          ],
          { autoAlpha: 1, clearProps: 'transform' },
        );
      });

      // Full 5-stage launch choreography when motion is enabled
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Initial pre-animation states
        gsap.set(curtainEl, { opacity: 1 });
        gsap.set(videoIntro, { scale: 1.05 });
        gsap.set(eyebrowLineEl, { scaleX: 0, autoAlpha: 0 });
        gsap.set(charEls, { autoAlpha: 0 });
        gsap.set(descCaretEl, { autoAlpha: 0 });
        gsap.set(ctaWrapEl, { x: -48, autoAlpha: 0 });
        gsap.set('.hero-feature-item', { y: 34, autoAlpha: 0 });

        eyebrowLiveEl.textContent = '';
        descLiveEl.textContent = '';

        const introTl = gsap.timeline();

        // STAGE 1: Background fades from pure dark obsidian to illuminated scene
        introTl
          .to(
            curtainEl,
            {
              opacity: 0,
              duration: 1.05,
              ease: 'power2.inOut',
            },
            0,
          )
          .to(
            videoIntro,
            {
              scale: 1,
              duration: 1.25,
              ease: 'power2.out',
            },
            0,
          );

        // STAGE 3A (follows Navbar's Stage 2 header + <hr> draw at ~1.55s):
        // Eyebrow <p> types quickly + Title decodes letter-by-letter A -> Z
        const eyebrowProxy = { count: 0 };
        introTl
          .to(
            eyebrowLineEl,
            {
              scaleX: 1,
              autoAlpha: 1,
              duration: 0.3,
              ease: 'power2.out',
            },
            1.55,
          )
          .to(
            eyebrowProxy,
            {
              count: EYEBROW_TEXT.length,
              duration: 0.24,
              ease: 'none',
              onUpdate: () => {
                eyebrowLiveEl.textContent = EYEBROW_TEXT.slice(
                  0,
                  Math.round(eyebrowProxy.count),
                );
              },
            },
            '<0.08',
          );

        const titleStartLabel = 'titleStart';
        introTl.addLabel(titleStartLabel, '>-0.04');

        let maxTitleSpan = 0;

        charEls.forEach((charEl, index) => {
          const targetChar = charEl.dataset.char ?? '';
          const targetIdx = ALPHABET.indexOf(targetChar);
          const charDelay = index * 0.028;

          if (targetIdx === -1) {
            const dotDuration = 0.08;
            maxTitleSpan = Math.max(maxTitleSpan, charDelay + dotDuration);
            introTl.to(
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

          // Cycle sequentially A -> B -> C -> ... -> targetChar
          const charProxy = { step: 0 };
          const cycleDuration = Math.min(0.42, 0.16 + targetIdx * 0.011);
          maxTitleSpan = Math.max(maxTitleSpan, charDelay + cycleDuration);

          introTl.to(
            charProxy,
            {
              step: targetIdx,
              duration: cycleDuration,
              ease: 'power1.out',
              onStart: () => {
                gsap.set(charEl, { autoAlpha: 1 });
                charEl.textContent = ALPHABET[0];
              },
              onUpdate: () => {
                const idx = Math.min(targetIdx, Math.round(charProxy.step));
                charEl.textContent = ALPHABET[idx];
              },
              onComplete: () => {
                charEl.textContent = targetChar;
              },
            },
            `${titleStartLabel}+=${charDelay}`,
          );
        });

        // STAGE 3B: Description <p> typewriter effect (zero CLS via hidden ghost)
        const descProxy = { count: 0 };
        introTl
          .set(descCaretEl, { autoAlpha: 1 }, `${titleStartLabel}+=${maxTitleSpan + 0.04}`)
          .to(
            descProxy,
            {
              count: DESCRIPTION_TEXT.length,
              duration: 1.15,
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

        // STAGE 4: Hero CTA enters briskly from left to right
        introTl.to(
          ctaWrapEl,
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.36,
            ease: 'power4.out',
          },
          '>-0.18',
        );

        // STAGE 5: Bottom feature items rise bottom-to-top one by one
        introTl.to(
          '.hero-feature-item',
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.52,
            stagger: 0.13,
            ease: 'power3.out',
          },
          '>-0.06',
        );

        // Ambient scroll dot pulse after launch completes
        if (scrollDotEl) {
          gsap.to(scrollDotEl, {
            y: 7,
            opacity: 0.25,
            duration: 1.25,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 4.2,
          });
        }

        // ScrollTrigger parallax + off-screen video pause
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
            onLeave: () => {
              videoRef.current?.pause();
            },
            onEnterBack: () => {
              videoRef.current?.play().catch(() => {});
            },
          },
        });

        scrollTl
          .to(videoScroll, { yPercent: 8, scale: 1.05, ease: 'none' }, 0)
          .to(contentScroll, { yPercent: -10, opacity: 0.35, ease: 'none' }, 0)
          .to(footerScroll, { yPercent: -6, opacity: 0.4, ease: 'none' }, 0);

        return () => {
          restoreFinalText();
        };
      });

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          ScrollTrigger.refresh();
        });
      }
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero"
      aria-labelledby="hero-heading"
    >
      {/* Full-Bleed Looping Video Background Stage */}
      <div className="hero-stage" aria-hidden="true">
        <div className="hero-stage__bleed">
          <div
            ref={videoScrollRef}
            className="hero-stage__plane hero-stage__plane--video"
          >
            <div ref={videoIntroRef} className="hero-stage__plane">
              <video
                ref={videoRef}
                className="hero-stage__video"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                controlsList="nodownload noplaybackrate noremoteplayback"
                disablePictureInPicture
                disableRemotePlayback
                onContextMenu={(e) => e.preventDefault()}
              >
                <source src="/webm/loop-hero.webm" type="video/webm" />
              </video>
            </div>
          </div>
        </div>

        {/* Cinematic readability & seamless edge vignettes */}
        <div className="hero-stage__vignette-top" />
        <div className="hero-stage__vignette-left" />
        <div className="hero-stage__vignette-bottom" />

        {/* Stage 1 dark-to-light reveal curtain */}
        <div ref={curtainRef} className="hero-stage__curtain" />
      </div>

      {/* Foreground UI Grid */}
      <div className="hero__shell">
        <div className="hero__main">
          <div ref={contentScrollRef} className="hero__editorial">
            <p className="hero__eyebrow" aria-label={EYEBROW_TEXT}>
              <span
                ref={eyebrowLineRef}
                className="hero__eyebrow-line"
                aria-hidden="true"
              />
              <span className="hero__type-slot" aria-hidden="true">
                <span className="hero__type-ghost">{EYEBROW_TEXT}</span>
                <span ref={eyebrowLiveRef} className="hero__type-live">
                  {EYEBROW_TEXT}
                </span>
              </span>
            </p>

            <h1
              id="hero-heading"
              className="hero__title"
              aria-label="LIGHTER. FASTER. MORE EXHILARATING."
            >
              {TITLE_LINES.map((line) => (
                <span
                  key={line.text}
                  className={`hero__title-line${
                    line.accent ? ' hero__title-line--accent' : ''
                  }`}
                  aria-hidden="true"
                >
                  {Array.from(line.text).map((ch, idx) =>
                    ch === ' ' ? (
                      <span key={`${line.text}-${idx}`} className="hero__char-space">
                        {' '}
                      </span>
                    ) : (
                      <span
                        key={`${line.text}-${idx}`}
                        className="hero__char-slot"
                      >
                        <span className="hero__char-ghost">{ch}</span>
                        <span className="hero__char-live" data-char={ch}>
                          {ch}
                        </span>
                      </span>
                    ),
                  )}
                </span>
              ))}
            </h1>

            <p className="hero__description" aria-label={DESCRIPTION_TEXT}>
              <span className="hero__type-slot hero__type-slot--block" aria-hidden="true">
                <span className="hero__type-ghost">{DESCRIPTION_TEXT}</span>
                <span className="hero__type-live">
                  <span ref={descriptionLiveRef}>{DESCRIPTION_TEXT}</span>
                  <span ref={descriptionCaretRef} className="hero__caret" />
                </span>
              </span>
            </p>

            <div ref={ctaWrapRef} className="hero__cta-wrap">
              <a href="#diseno" className="pill-cta hero__cta">
                Descubrir el 750S
              </a>
            </div>
          </div>
        </div>

        <div ref={footerScrollRef} className="hero__bottom">
          <div className="hero-scroll-cue hero-feature-item" aria-hidden="true">
            <span className="hero-scroll-cue__stem" />
            <div className="hero-scroll-cue__row">
              <span className="hero-scroll-cue__mouse">
                <span ref={scrollDotRef} className="hero-scroll-cue__dot" />
              </span>
              <span className="hero-scroll-cue__label">Scroll</span>
            </div>
          </div>

          <dl className="hero-metrics" aria-label="Especificaciones principales">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="hero-metric hero-feature-item">
                <dt className="hero-metric__label">{metric.label}</dt>
                <dd className="hero-metric__value">
                  <span className="hero-metric__number">{metric.value}</span>
                  <span className="hero-metric__unit">{metric.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
});
