import { memo, useEffect, useRef, type FormEvent } from 'react';
import { useLanguage } from '../../i18n/languageContext';
import type {
  BookingConfirmation,
  BookingMode,
} from '../../data/navigation';
import './BookingModal.css';

interface BookingModalProps {
  readonly mode: BookingMode | null;
  readonly onClose: () => void;
  readonly onSubmitSuccess: (confirmation: BookingConfirmation) => void;
}

const CLOSE_ICON = (
  <svg
    className="booking-modal__close-icon"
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

function getTodayIsoDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function generateReference(mode: BookingMode) {
  const prefix = mode === 'appointment' ? 'MCL-CITA' : 'MCL-750S';
  const digits = String(Math.floor(1000 + Math.random() * 9000));
  return `${prefix}-${digits}`;
}

function sanitizeDisplayName(raw: string): string {
  return raw.replace(/[<>]/g, '').trim().slice(0, 80);
}

export const BookingModal = memo(function BookingModal({
  mode,
  onClose,
  onSubmitSuccess,
}: BookingModalProps) {
  const { language, t } = useLanguage();
  const copy = t.booking;

  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const savedScrollYRef = useRef<number | null>(null);
  const minDate = getTodayIsoDate();

  const isAppointment = mode === 'appointment';
  const activeCopy = isAppointment ? copy.appointment : copy.testDrive;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (mode !== null) {
      formRef.current?.reset();
      if (!dialog.open) {
        const currentY = window.scrollY;
        savedScrollYRef.current = currentY;
        dialog.showModal();
        closeBtnRef.current?.focus({ preventScroll: true });
        if (window.scrollY !== currentY) {
          window.scrollTo({ top: currentY, behavior: 'auto' });
        }
      }
    } else {
      formRef.current?.reset();
      if (dialog.open) {
        dialog.close();
      }
    }
  }, [mode]);

  useEffect(() => {
    const wipeForm = () => {
      formRef.current?.reset();
    };

    window.addEventListener('pagehide', wipeForm);
    return () => {
      window.removeEventListener('pagehide', wipeForm);
      wipeForm();
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      dialog.returnValue = '';
      formRef.current?.reset();
      const restoreY = savedScrollYRef.current;
      savedScrollYRef.current = null;
      onClose();
      if (restoreY !== null && window.scrollY !== restoreY) {
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: restoreY, behavior: 'auto' });
        });
      }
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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!mode) return;

    const data = new FormData(event.currentTarget);
    const name = sanitizeDisplayName(String(data.get('name') ?? ''));
    const date = String(data.get('date') ?? '').trim();
    const detail = isAppointment
      ? `${String(data.get('showroom') ?? copy.showrooms[0])} · ${String(data.get('timeSlot') ?? copy.timeSlots[0])}`
      : String(data.get('variant') ?? copy.variants[0]);

    const confirmation: BookingConfirmation = {
      mode,
      name,
      date,
      detail,
      reference: generateReference(mode),
    };

    formRef.current?.reset();
    dialogRef.current?.close();
    onSubmitSuccess(confirmation);
  };

  return (
    <dialog
      ref={dialogRef}
      className="booking-modal"
      aria-labelledby="booking-modal-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {/* Centered McLaren Emblem Glassmorphism Watermark */}
      <div className="booking-modal__bg-emblem" aria-hidden="true">
        <svg
          className="booking-modal__bg-svg"
          viewBox="18.8 9.9 5.5 3.3"
          fill="none"
        >
          <defs>
            <linearGradient
              id="booking-modal-papaya"
              x1="0"
              y1="1"
              x2="1"
              y2="0"
            >
              <stop offset="0%" stopColor="#FF6A00" />
              <stop offset="55%" stopColor="#FF8E3C" />
              <stop offset="100%" stopColor="#FFB067" />
            </linearGradient>
          </defs>
          <path
            d="M19.062 11.713c3.305-2.139 7.748-2.208 2.564 1.248l.082-.11c1.467-2.016-1.522-1.563-2.578-1.166l-.068.028z"
            fill="url(#booking-modal-papaya)"
          />
        </svg>
      </div>

      <div className="booking-modal__surface">
        <div className="booking-modal__header">
          <div>
            <p className="booking-modal__eyebrow">
              <span>{activeCopy.eyebrow}</span>
              <span className="booking-modal__eyebrow-line" aria-hidden="true" />
            </p>
            <h1 id="booking-modal-title" className="booking-modal__title">
              {activeCopy.title}
            </h1>
            <p className="booking-modal__subtitle">{activeCopy.subtitle}</p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="booking-modal__close"
            onClick={onClose}
            aria-label={copy.closeAria}
          >
            {CLOSE_ICON}
          </button>
        </div>

        <form
          ref={formRef}
          key={`${language}-${mode ?? 'closed'}`}
          className="booking-form"
          autoComplete="off"
          data-lpignore="true"
          data-form-type="other"
          onSubmit={handleSubmit}
        >
          <div className="booking-form__grid">
            <label className="booking-field booking-field--full">
              <span className="booking-field__label">{copy.fields.name}</span>
              <input
                type="text"
                name="name"
                required
                maxLength={80}
                autoComplete="off"
                data-lpignore="true"
                data-form-type="other"
                placeholder={copy.fields.namePlaceholder}
                className="booking-field__input"
              />
            </label>

            <label className="booking-field">
              <span className="booking-field__label">{copy.fields.email}</span>
              <input
                type="email"
                name="email"
                required
                maxLength={120}
                autoComplete="off"
                data-lpignore="true"
                data-form-type="other"
                placeholder={copy.fields.emailPlaceholder}
                className="booking-field__input"
              />
            </label>

            <label className="booking-field">
              <span className="booking-field__label">{copy.fields.phone}</span>
              <input
                type="tel"
                name="phone"
                required
                maxLength={32}
                autoComplete="off"
                data-lpignore="true"
                data-form-type="other"
                placeholder={copy.fields.phonePlaceholder}
                className="booking-field__input"
              />
            </label>

            {isAppointment ? (
              <>
                <label className="booking-field">
                  <span className="booking-field__label">
                    {copy.fields.showroom}
                  </span>
                  <select
                    name="showroom"
                    defaultValue={copy.showrooms[0]}
                    autoComplete="off"
                    className="booking-field__input booking-field__select"
                  >
                    {copy.showrooms.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="booking-field">
                  <span className="booking-field__label">
                    {copy.fields.timeSlot}
                  </span>
                  <select
                    name="timeSlot"
                    defaultValue={copy.timeSlots[0]}
                    autoComplete="off"
                    className="booking-field__input booking-field__select"
                  >
                    {copy.timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="booking-field booking-field--full">
                  <span className="booking-field__label">
                    {copy.fields.date}
                  </span>
                  <input
                    type="date"
                    name="date"
                    required
                    min={minDate}
                    autoComplete="off"
                    className="booking-field__input"
                  />
                </label>

                <label className="booking-field booking-field--full">
                  <span className="booking-field__label">
                    {copy.fields.notes}
                  </span>
                  <textarea
                    name="notes"
                    rows={2}
                    maxLength={300}
                    autoComplete="off"
                    data-lpignore="true"
                    placeholder={copy.fields.notesPlaceholder}
                    className="booking-field__input booking-field__textarea"
                  />
                </label>
              </>
            ) : (
              <>
                <label className="booking-field">
                  <span className="booking-field__label">
                    {copy.fields.variant}
                  </span>
                  <select
                    name="variant"
                    defaultValue={copy.variants[0]}
                    autoComplete="off"
                    className="booking-field__input booking-field__select"
                  >
                    {copy.variants.map((variant) => (
                      <option key={variant} value={variant}>
                        {variant}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="booking-field">
                  <span className="booking-field__label">
                    {copy.fields.date}
                  </span>
                  <input
                    type="date"
                    name="date"
                    required
                    min={minDate}
                    autoComplete="off"
                    className="booking-field__input"
                  />
                </label>

                <label className="booking-check booking-field--full">
                  <input
                    type="checkbox"
                    name="license"
                    required
                    className="booking-check__box"
                  />
                  <span className="booking-check__text">
                    {copy.fields.license}
                  </span>
                </label>
              </>
            )}
          </div>

          <div className="booking-form__footer">
            <p className="booking-form__note">{copy.note}</p>
            <button type="submit" className="pill-cta booking-form__submit">
              {activeCopy.submit}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
});
