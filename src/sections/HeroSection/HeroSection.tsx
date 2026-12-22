import { memo, useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap';
import { useLanguage } from '../../i18n/languageContext';
import './HeroSection.css';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const stripDiacritics = (ch: string) =>
  ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export const HeroSection = memo(function HeroSection() {
  const { language, t } = useLanguage();
  const heroCopy = t.hero;

  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const curtainRef = useRef<HTMLDivElement>(null);
  const videoScrollRef = useRef<HTMLDivElement>(null);
  const videoIntroRef = useRef<HTMLDivElement>(null);
  const contentScrollRef = useRef<HTMLDivElement>(null);
  const footerScrollRef = useRef<HTMLDivElement>(null);

  const eyebrowLineRef = useRef<HTMLSpanElement>(null);
  const eyebrowLiveRef = useRef<HTMLSpanElement>(null);
  const descriptionLiveRef = useRef<HTMLSpanElement>(null);
  const descriptionCaretRef = useRef<HTMLSpanElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const scrollDotRef = useRef<HTMLSpanElement>(null);

  const introCompletedRef = useRef(false);
  const copyRef = useRef(heroCopy);
  useEffect(() => {
    copyRef.current = heroCopy;
  }, [heroCopy]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      videoEl.pause();
    }
  }, []);

  // Immediately sync live text & visibility when switching language after intro
  useEffect(() => {
    if (!introCompletedRef.current) return;
    const sectionEl = sectionRef.current;
    const eyebrowLiveEl = eyebrowLiveRef.current;
    const descLiveEl = descriptionLiveRef.current;
    const descCaretEl = descriptionCaretRef.current;

    if (!sectionEl || !eyebrowLiveEl || !descLiveEl) return;

    const charEls = Array.from(
      sectionEl.querySelectorAll<HTMLSpanElement>('.hero__char-live'),
    );
    charEls.forEach((el) => {
      el.textContent = el.dataset.char ?? '';
    });
    gsap.set(charEls, { autoAlpha: 1 });
    eyebrowLiveEl.textContent = heroCopy.eyebrow;
    descLiveEl.textContent = heroCopy.description;
    if (descCaretEl) {
      gsap.set(descCaretEl, { autoAlpha: 0 });
    }
  }, [language, heroCopy]);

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
        const latest = copyRef.current;
        const currentCharEls = Array.from(
          sectionEl.querySelectorAll<HTMLSpanElement>('.hero__char-live'),
        );
        currentCharEls.forEach((el) => {
          el.textContent = el.dataset.char ?? '';
        });
        eyebrowLiveEl.textContent = latest.eyebrow;
        descLiveEl.textContent = latest.description;
      };

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        introCompletedRef.current = true;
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

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(curtainEl, { opacity: 1 });
        gsap.set(videoIntro, { scale: 1.05 });
        gsap.set(eyebrowLineEl, { scaleX: 0, autoAlpha: 0 });
        gsap.set(charEls, { autoAlpha: 0 });
        gsap.set(descCaretEl, { autoAlpha: 0 });
        gsap.set(ctaWrapEl, { x: -48, autoAlpha: 0 });
        gsap.set('.hero-feature-item', { y: 34, autoAlpha: 0 });

        eyebrowLiveEl.textContent = '';
        descLiveEl.textContent = '';

        const introTl = gsap.timeline({
          onComplete: () => {
            introCompletedRef.current = true;
          },
        });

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

        // STAGE 3A (follows Navbar's Stage 2 header + <hr> draw at ~1.55s)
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
              count: copyRef.current.eyebrow.length,
              duration: 0.24,
              ease: 'none',
              onUpdate: () => {
                eyebrowLiveEl.textContent = copyRef.current.eyebrow.slice(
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
          const baseChar = stripDiacritics(targetChar);
          const targetIdx = ALPHABET.indexOf(baseChar);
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

        // STAGE 3B: Description <p> typewriter effect
        const descProxy = { count: 0 };
        introTl
          .set(
            descCaretEl,
            { autoAlpha: 1 },
            `${titleStartLabel}+=${maxTitleSpan + 0.04}`,
          )
          .to(
            descProxy,
            {
              count: copyRef.current.description.length,
              duration: 1.15,
              ease: 'none',
              onUpdate: () => {
                descLiveEl.textContent = copyRef.current.description.slice(
                  0,
                  Math.round(descProxy.count),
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

        <div className="hero-stage__vignette-top" />
        <div className="hero-stage__vignette-left" />
        <div className="hero-stage__vignette-bottom" />
        <div ref={curtainRef} className="hero-stage__curtain" />
      </div>

      {/* Foreground UI Grid */}
      <div className="hero__shell">
        <div className="hero__main">
          <div ref={contentScrollRef} className="hero__editorial">
            <p className="hero__eyebrow" aria-label={heroCopy.eyebrow}>
              <span
                ref={eyebrowLineRef}
                className="hero__eyebrow-line"
                aria-hidden="true"
              />
              <span className="hero__type-slot" aria-hidden="true">
                <span className="hero__type-ghost">{heroCopy.eyebrow}</span>
                <span ref={eyebrowLiveRef} className="hero__type-live">
                  {heroCopy.eyebrow}
                </span>
              </span>
            </p>

            <h1
              id="hero-heading"
              className="hero__title"
              aria-label={heroCopy.titleAria}
            >
              {heroCopy.titleLines.map((line) => (
                <span
                  key={`${language}-${line.text}`}
                  className={`hero__title-line${
                    line.accent ? ' hero__title-line--accent' : ''
                  }`}
                  aria-hidden="true"
                >
                  {Array.from(line.text).map((ch, idx) =>
                    ch === ' ' ? (
                      <span
                        key={`${language}-${line.text}-${idx}`}
                        className="hero__char-space"
                      >
                        {' '}
                      </span>
                    ) : (
                      <span
                        key={`${language}-${line.text}-${idx}`}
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

            <p className="hero__description" aria-label={heroCopy.description}>
              <span
                className="hero__type-slot hero__type-slot--block"
                aria-hidden="true"
              >
                <span className="hero__type-ghost">{heroCopy.description}</span>
                <span className="hero__type-live">
                  <span ref={descriptionLiveRef}>{heroCopy.description}</span>
                  <span ref={descriptionCaretRef} className="hero__caret" />
                </span>
              </span>
            </p>

            <div ref={ctaWrapRef} className="hero__cta-wrap">
              <a href="#diseno" className="pill-cta hero__cta">
                {heroCopy.cta}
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
              <span className="hero-scroll-cue__label">
                {heroCopy.scrollLabel}
              </span>
            </div>
          </div>

          <dl className="hero-metrics" aria-label={heroCopy.metricsAria}>
            {heroCopy.metrics.map((metric) => (
              <div key={metric.value} className="hero-metric hero-feature-item">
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
