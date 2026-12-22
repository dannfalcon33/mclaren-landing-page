import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap';
import { useLanguage } from '../../i18n/languageContext';
import './GallerySection.css';

const SLIDE_ASSETS = [
  { id: 'vista-tres-cuartos', src: '/galery/picture-1.webp' },
  { id: 'vista-frontal', src: '/galery/picture-2.webp' },
  { id: 'perfil-lateral', src: '/galery/picture-3.webp' },
  { id: 'vista-trasera', src: '/galery/picture-4.webp' },
  { id: 'puerta-diedrica', src: '/galery/picture-5.webp' },
  { id: 'puesto-conduccion', src: '/galery/picture-6.webp' },
] as const;

const AUTOPLAY_INTERVAL_MS = 4800;

const CHEVRON_LEFT = (
  <svg
    className="gallery-icon"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M14.5 6L8.5 12L14.5 18"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CHEVRON_RIGHT = (
  <svg
    className="gallery-icon"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M9.5 6L15.5 12L9.5 18"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface SlideState {
  readonly activeIndex: number;
  readonly prevIndex: number | null;
  readonly direction: 1 | -1;
}

export const GallerySection = memo(function GallerySection() {
  const { t } = useLanguage();
  const copy = t.gallery;

  const sectionRef = useRef<HTMLElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const captionRef = useRef<HTMLDivElement>(null);
  const isInViewRef = useRef(true);
  const isPausedRef = useRef(false);

  const [slideState, setSlideState] = useState<SlideState>({
    activeIndex: 0,
    prevIndex: null,
    direction: 1,
  });

  const stepTo = useCallback((nextIndex: number, direction: 1 | -1) => {
    setSlideState((prev) => {
      const normalized =
        (nextIndex + SLIDE_ASSETS.length) % SLIDE_ASSETS.length;
      if (normalized === prev.activeIndex) return prev;
      return {
        activeIndex: normalized,
        prevIndex: prev.activeIndex,
        direction,
      };
    });
  }, []);

  const handleNext = useCallback(() => {
    setSlideState((prev) => ({
      activeIndex: (prev.activeIndex + 1) % SLIDE_ASSETS.length,
      prevIndex: prev.activeIndex,
      direction: 1,
    }));
  }, []);

  const handlePrev = useCallback(() => {
    setSlideState((prev) => ({
      activeIndex:
        (prev.activeIndex - 1 + SLIDE_ASSETS.length) % SLIDE_ASSETS.length,
      prevIndex: prev.activeIndex,
      direction: -1,
    }));
  }, []);

  const { activeIndex } = slideState;
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      if (isInViewRef.current && !isPausedRef.current) {
        setSlideState({
          activeIndex: (activeIndex + 1) % SLIDE_ASSETS.length,
          prevIndex: activeIndex,
          direction: 1,
        });
      }
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [activeIndex]);

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => {
          isInViewRef.current = self.isActive;
        },
      });

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.gallery-fade', { autoAlpha: 1, clearProps: 'transform' });
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.gallery-fade', {
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.16,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 76%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  useGSAP(
    () => {
      const {
        activeIndex: current,
        prevIndex: previous,
        direction,
      } = slideState;
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      const currentEl = slideRefs.current[current];
      const prevEl = previous !== null ? slideRefs.current[previous] : null;
      const captionEl = captionRef.current;

      slideRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (idx !== current && idx !== previous) {
          gsap.set(el, {
            autoAlpha: 0,
            xPercent: 0,
            scale: 1,
            zIndex: 1,
          });
        }
      });

      if (!currentEl) return;

      if (previous === null || reducedMotion) {
        gsap.set(currentEl, {
          autoAlpha: 1,
          xPercent: 0,
          scale: 1,
          zIndex: 3,
        });
        if (prevEl && prevEl !== currentEl) {
          gsap.set(prevEl, { autoAlpha: 0, zIndex: 1 });
        }
        if (captionEl) {
          gsap.set(captionEl, { autoAlpha: 1, y: 0 });
        }
        return;
      }

      gsap.set(currentEl, { zIndex: 3 });
      gsap.fromTo(
        currentEl,
        {
          xPercent: direction * 100,
          scale: 1.07,
          autoAlpha: 1,
        },
        {
          xPercent: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 1.05,
          ease: 'power3.inOut',
          overwrite: 'auto',
        },
      );

      if (prevEl && prevEl !== currentEl) {
        gsap.set(prevEl, { zIndex: 2 });
        gsap.fromTo(
          prevEl,
          { xPercent: 0, scale: 1, autoAlpha: 1 },
          {
            xPercent: direction * -24,
            scale: 0.96,
            autoAlpha: 0.25,
            duration: 1.05,
            ease: 'power3.inOut',
            overwrite: 'auto',
            onComplete: () => {
              gsap.set(prevEl, { autoAlpha: 0, zIndex: 1 });
            },
          },
        );
      }

      if (captionEl) {
        gsap.fromTo(
          captionEl,
          { y: 20, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.65,
            delay: 0.32,
            ease: 'power3.out',
            overwrite: 'auto',
          },
        );
      }
    },
    { scope: sectionRef, dependencies: [slideState] },
  );

  const activeSlideCopy = copy.slides[slideState.activeIndex];

  return (
    <section
      id="galeria"
      ref={sectionRef}
      className="gallery"
      aria-labelledby="gallery-heading"
      aria-roledescription="carousel"
      onMouseEnter={() => {
        isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        isPausedRef.current = false;
      }}
    >
      <div className="gallery-bg-stage" aria-hidden="true">
        {SLIDE_ASSETS.map((asset, idx) => (
          <div
            key={asset.id}
            ref={(el) => {
              slideRefs.current[idx] = el;
            }}
            className="gallery-bg-slide"
          >
            <img
              src={asset.src}
              alt={copy.slides[idx]?.alt ?? ''}
              width={2720}
              height={1530}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="gallery-bg-slide__img"
            />
          </div>
        ))}

        <div className="gallery-bg-stage__vignette-top" />
        <div className="gallery-bg-stage__vignette-bottom" />
      </div>

      <div className="gallery__shell">
        <header className="gallery__header">
          <p className="gallery__eyebrow gallery-fade">
            <span className="gallery__eyebrow-line" aria-hidden="true" />
            <span>{copy.eyebrow}</span>
            <span className="gallery__eyebrow-line" aria-hidden="true" />
          </p>

          <h1 id="gallery-heading" className="gallery__title gallery-fade">
            {copy.title}
          </h1>

          <p className="gallery__description gallery-fade">
            {copy.description}
          </p>
        </header>

        <div className="gallery__footer-bar">
          <div className="gallery__controls gallery-fade">
            <div className="gallery__arrows">
              <button
                type="button"
                className="gallery__arrow-btn"
                onClick={handlePrev}
                aria-label={copy.prevAria}
              >
                {CHEVRON_LEFT}
              </button>
              <button
                type="button"
                className="gallery__arrow-btn"
                onClick={handleNext}
                aria-label={copy.nextAria}
              >
                {CHEVRON_RIGHT}
              </button>
            </div>

            <nav className="gallery-markers" aria-label={copy.markersAria}>
              {SLIDE_ASSETS.map((asset, idx) => (
                <button
                  key={asset.id}
                  type="button"
                  className="gallery-marker"
                  aria-current={
                    idx === slideState.activeIndex ? 'true' : undefined
                  }
                  aria-label={copy.viewSlideAria(
                    idx + 1,
                    copy.slides[idx]?.highlight ?? '',
                  )}
                  onClick={() =>
                    stepTo(idx, idx >= slideState.activeIndex ? 1 : -1)
                  }
                >
                  <span className="gallery-marker__pill" aria-hidden="true" />
                </button>
              ))}
            </nav>
          </div>

          <div
            ref={captionRef}
            className="gallery__callout"
            aria-live="polite"
          >
            <span className="gallery__callout-index">
              0{slideState.activeIndex + 1} / 0{SLIDE_ASSETS.length}
            </span>
            <h2 className="gallery__callout-title">
              {activeSlideCopy?.highlight}
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
});
