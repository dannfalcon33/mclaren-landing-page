import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import './GallerySection.css';

interface GallerySlide {
  readonly id: string;
  readonly index: number;
  readonly src: string;
  readonly alt: string;
  readonly title: string;
}

const GALLERY_SLIDES: readonly GallerySlide[] = [
  {
    id: 'vista-tres-cuartos',
    index: 0,
    src: '/galery/picture-1.webp',
    alt: 'McLaren 750S naranja papaya en vista tres cuartos frontal dentro de hangar industrial',
    title: 'Vista tres cuartos frontal',
  },
  {
    id: 'vista-frontal',
    index: 1,
    src: '/galery/picture-2.webp',
    alt: 'McLaren 750S vista frontal simétrica con faros LED encendidos',
    title: 'Presencia frontal',
  },
  {
    id: 'perfil-lateral',
    index: 2,
    src: '/galery/picture-3.webp',
    alt: 'Perfil lateral completo del McLaren 750S resaltando su silueta aerodinámica y pinzas naranja',
    title: 'Silueta aerodinámica',
  },
  {
    id: 'vista-trasera',
    index: 3,
    src: '/galery/picture-4.webp',
    alt: 'Vista tres cuartos trasera del McLaren 750S con alerón activo y difusor en fibra de carbono',
    title: 'Alerón y difusor trasero',
  },
  {
    id: 'puerta-diedrica',
    index: 4,
    src: '/galery/picture-5.webp',
    alt: 'Puerta diédrica abierta revelando los asientos baquet en fibra de carbono y cinturones naranja',
    title: 'Cabina y puertas diédricas',
  },
  {
    id: 'puesto-conduccion',
    index: 5,
    src: '/galery/picture-6.webp',
    alt: 'Interior completo del puesto de conducción del McLaren 750S en Alcantara y fibra de carbono',
    title: 'Puesto de conducción',
  },
];

const AUTOPLAY_INTERVAL_MS = 4200;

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

const CLOSE_ICON = (
  <svg
    className="gallery-icon"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

/* =========================================================
   ISOLATED CENTERED CAROUSEL WITH SIDE ARROWS & AUTOPLAY
   ========================================================= */
interface CarouselProps {
  readonly paused: boolean;
  readonly onOpenSlide: (slideIndex: number) => void;
}

const GalleryCarousel = memo(function GalleryCarousel({
  paused,
  onOpenSlide,
}: CarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredOrFocused, setHoveredOrFocused] = useState(false);

  const activeSlide = GALLERY_SLIDES[activeIndex];

  useEffect(() => {
    if (paused || hoveredOrFocused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % GALLERY_SLIDES.length);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [paused, hoveredOrFocused, activeIndex]);

  const handlePrev = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + GALLERY_SLIDES.length) % GALLERY_SLIDES.length,
    );
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % GALLERY_SLIDES.length);
  }, []);

  const handleOpenActive = useCallback(() => {
    onOpenSlide(activeSlide.index);
  }, [activeSlide.index, onOpenSlide]);

  return (
    <div
      className="gallery-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Carrusel de fotografías del McLaren 750S"
      onMouseEnter={() => setHoveredOrFocused(true)}
      onMouseLeave={() => setHoveredOrFocused(false)}
      onFocus={() => setHoveredOrFocused(true)}
      onBlur={() => setHoveredOrFocused(false)}
    >
      <div className="gallery-carousel__row">
        <button
          type="button"
          className="gallery-carousel__arrow gallery-carousel__arrow--prev"
          onClick={handlePrev}
          aria-label="Fotografía anterior"
        >
          {CHEVRON_LEFT}
        </button>

        <button
          type="button"
          className="gallery-carousel__stage"
          onClick={handleOpenActive}
          aria-label={`Ampliar imagen ${activeSlide.index + 1} de ${GALLERY_SLIDES.length}: ${activeSlide.title}`}
        >
          {GALLERY_SLIDES.map((slide) => (
            <img
              key={slide.id}
              src={slide.src}
              alt={slide.alt}
              width={2720}
              height={1530}
              loading="lazy"
              decoding="async"
              draggable={false}
              className={`gallery-carousel__img ${
                slide.index === activeIndex ? 'is-active' : ''
              }`}
            />
          ))}

          <div className="gallery-card__overlay">
            <span className="gallery-card__meta">
              <span className="gallery-card__index">
                0{activeSlide.index + 1} / 0{GALLERY_SLIDES.length}
              </span>
              <span className="gallery-card__caption">{activeSlide.title}</span>
            </span>
            <span className="gallery-card__hint">Ver galería</span>
          </div>
        </button>

        <button
          type="button"
          className="gallery-carousel__arrow gallery-carousel__arrow--next"
          onClick={handleNext}
          aria-label="Fotografía siguiente"
        >
          {CHEVRON_RIGHT}
        </button>
      </div>

      <nav
        className="gallery-markers"
        aria-label="Selector de fotografía del carrusel"
      >
        {GALLERY_SLIDES.map((slide) => (
          <button
            key={slide.id}
            type="button"
            className="gallery-marker"
            aria-current={slide.index === activeIndex ? 'true' : undefined}
            aria-label={`Mostrar imagen ${slide.index + 1}: ${slide.title}`}
            onClick={() => setActiveIndex(slide.index)}
          >
            <span className="gallery-marker__pill" aria-hidden="true" />
          </button>
        ))}
      </nav>
    </div>
  );
});

/* =========================================================
   NATIVE <dialog> LIGHTBOX MODAL
   ========================================================= */
interface GalleryModalProps {
  readonly activeIndex: number | null;
  readonly onClose: () => void;
  readonly onSelectIndex: (index: number) => void;
}

const GalleryModal = memo(function GalleryModal({
  activeIndex,
  onClose,
  onSelectIndex,
}: GalleryModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const currentSlide =
    activeIndex !== null ? GALLERY_SLIDES[activeIndex] : GALLERY_SLIDES[0];

  const handlePrev = useCallback(() => {
    if (activeIndex === null) return;
    onSelectIndex(
      (activeIndex - 1 + GALLERY_SLIDES.length) % GALLERY_SLIDES.length,
    );
  }, [activeIndex, onSelectIndex]);

  const handleNext = useCallback(() => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex + 1) % GALLERY_SLIDES.length);
  }, [activeIndex, onSelectIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleNativeClose);

    const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype;
    let pressedOutside = false;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    if (!supportsClosedBy) {
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
    }

    return () => {
      dialog.removeEventListener('close', handleNativeClose);
      if (!supportsClosedBy) {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      }
    };
  }, [onClose]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, handlePrev, handleNext]);

  return (
    <dialog
      ref={dialogRef}
      className="gallery-modal"
      aria-labelledby="gallery-modal-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="gallery-modal__surface">
        <div className="gallery-modal__topbar">
          <div className="gallery-modal__heading-group">
            <span className="gallery-modal__counter">
              0{currentSlide.index + 1} / 0{GALLERY_SLIDES.length}
            </span>
            <h1 id="gallery-modal-title" className="gallery-modal__title">
              {currentSlide.title}
            </h1>
          </div>

          <button
            type="button"
            className="gallery-modal__close"
            onClick={onClose}
            aria-label="Cerrar galería"
            autoFocus
          >
            {CLOSE_ICON}
          </button>
        </div>

        <div className="gallery-modal__viewport">
          <button
            type="button"
            className="gallery-modal__nav gallery-modal__nav--prev"
            onClick={handlePrev}
            aria-label="Fotografía anterior"
          >
            {CHEVRON_LEFT}
          </button>

          <figure
            className="gallery-modal__figure"
            onContextMenu={(e) => e.preventDefault()}
          >
            <img
              key={currentSlide.id}
              src={currentSlide.src}
              alt={currentSlide.alt}
              width={2720}
              height={1530}
              draggable={false}
              className="gallery-modal__img"
            />
          </figure>

          <button
            type="button"
            className="gallery-modal__nav gallery-modal__nav--next"
            onClick={handleNext}
            aria-label="Fotografía siguiente"
          >
            {CHEVRON_RIGHT}
          </button>
        </div>

        <nav
          className="gallery-modal__thumbs"
          aria-label="Seleccionar fotografía en la galería"
        >
          {GALLERY_SLIDES.map((slide) => (
            <button
              key={slide.id}
              type="button"
              className="gallery-modal__thumb"
              aria-current={slide.index === currentSlide.index ? 'true' : undefined}
              aria-label={`Ver fotografía ${slide.index + 1}: ${slide.title}`}
              onClick={() => onSelectIndex(slide.index)}
            >
              <img
                src={slide.src}
                alt=""
                width={2720}
                height={1530}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="gallery-modal__thumb-img"
              />
            </button>
          ))}
        </nav>
      </div>
    </dialog>
  );
});

/* =========================================================
   SECTION 4 — GALLERY SECTION
   ========================================================= */
export const GallerySection = memo(function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const beamsLayerRef = useRef<HTMLDivElement>(null);
  const glowLayerRef = useRef<HTMLDivElement>(null);

  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const handleOpenSlide = useCallback((index: number) => {
    setModalIndex(index);
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalIndex(null);
  }, []);

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      const beamsEl = beamsLayerRef.current;
      const glowEl = glowLayerRef.current;

      if (!sectionEl || !beamsEl || !glowEl) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set([beamsEl, glowEl, '.gallery-fade'], {
          autoAlpha: 1,
          clearProps: 'transform',
        });
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Black & Papaya Orange CSS depth layers parallax
        const depthTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        });

        depthTl
          .fromTo(
            beamsEl,
            { yPercent: -10, xPercent: -2.5 },
            { yPercent: 10, xPercent: 2.5, ease: 'none' },
            0,
          )
          .fromTo(
            glowEl,
            { yPercent: 14, scale: 0.92, opacity: 0.65 },
            { yPercent: -12, scale: 1.08, opacity: 1, ease: 'none' },
            0,
          );

        // 2. Clean fade-in choreography exclusive to Gallery (eyebrow, h1, h2, p, carousel)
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

  return (
    <section
      id="galeria"
      ref={sectionRef}
      className="gallery"
      aria-labelledby="gallery-heading"
    >
      {/* Pure Black & Papaya Orange CSS Depth Layers */}
      <div className="gallery-bg" aria-hidden="true">
        <div className="gallery-bg__base" />
        <div ref={beamsLayerRef} className="gallery-bg__beams" />
        <div ref={glowLayerRef} className="gallery-bg__glow" />
        <div className="gallery-bg__vignette" />
      </div>

      <div className="gallery__inner">
        <header className="gallery__header">
          <p className="gallery__eyebrow gallery-fade">
            <span className="gallery__eyebrow-line" aria-hidden="true" />
            <span>GALERÍA</span>
            <span className="gallery__eyebrow-line" aria-hidden="true" />
          </p>

          <h1 id="gallery-heading" className="gallery__title gallery-fade">
            Una obra maestra en movimiento.
          </h1>

          <h2 className="gallery__subtitle gallery-fade">
            Escultura aerodinámica en cada ángulo.
          </h2>

          <p className="gallery__description gallery-fade">
            Explora la silueta en fibra de carbono, las puertas diédricas y el
            puesto de conducción forjados para dominar el aire y el asfalto.
          </p>
        </header>

        <div className="gallery__stage-wrap gallery-fade">
          <GalleryCarousel
            paused={modalIndex !== null}
            onOpenSlide={handleOpenSlide}
          />
        </div>
      </div>

      <GalleryModal
        activeIndex={modalIndex}
        onClose={handleCloseModal}
        onSelectIndex={handleOpenSlide}
      />
    </section>
  );
});
