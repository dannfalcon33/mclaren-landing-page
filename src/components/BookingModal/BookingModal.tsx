import { memo, useEffect, useRef, type FormEvent } from 'react';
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

const SHOWROOMS = [
  'McLaren Madrid',
  'McLaren Barcelona',
  'McLaren Miami',
  'McLaren Ciudad de México',
  'McLaren Londres',
] as const;

const TIME_SLOTS = [
  'Mañana (10:00 – 13:00)',
  'Tarde (15:00 – 19:00)',
] as const;

const VARIANTS = [
  'McLaren 750S Coupé',
  'McLaren 750S Spider',
] as const;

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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const minDate = getTodayIsoDate();

  const isAppointment = mode === 'appointment';
  const eyebrow = isAppointment ? 'CONCESIONARIO OFICIAL' : 'McLAREN 750S';
  const title = isAppointment
    ? 'Agendar cita con un agente'
    : 'Solicitar prueba de manejo';
  const subtitle = isAppointment
    ? 'Completa tus datos para coordinar una visita privada y asesoría personalizada.'
    : 'Completa tus datos para reservar tu experiencia al volante del McLaren 750S.';
  const submitLabel = isAppointment
    ? 'Confirmar cita'
    : 'Solicitar Prueba de Manejo';

  // Open / close native dialog and always wipe form inputs
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (mode !== null) {
      formRef.current?.reset();
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      formRef.current?.reset();
      if (dialog.open) {
        dialog.close();
      }
    }
  }, [mode]);

  // Wipe form inputs on bfcache pagehide / unmount so nothing persists in browser memory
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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!mode) return;

    const data = new FormData(event.currentTarget);
    // Keep only non-sensitive summary fields in ephemeral memory; discard email, phone & notes
    const name = sanitizeDisplayName(String(data.get('name') ?? ''));
    const date = String(data.get('date') ?? '').trim();
    const detail = isAppointment
      ? `${String(data.get('showroom') ?? SHOWROOMS[0])} · ${String(data.get('timeSlot') ?? TIME_SLOTS[0])}`
      : String(data.get('variant') ?? VARIANTS[0]);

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
      <div className="booking-modal__surface">
        <div className="booking-modal__header">
          <div>
            <p className="booking-modal__eyebrow">
              <span>{eyebrow}</span>
              <span className="booking-modal__eyebrow-line" aria-hidden="true" />
            </p>
            <h1 id="booking-modal-title" className="booking-modal__title">
              {title}
            </h1>
            <p className="booking-modal__subtitle">{subtitle}</p>
          </div>

          <button
            type="button"
            className="booking-modal__close"
            onClick={onClose}
            aria-label="Cerrar formulario"
          >
            {CLOSE_ICON}
          </button>
        </div>

        <form
          ref={formRef}
          key={mode ?? 'closed'}
          className="booking-form"
          autoComplete="off"
          data-lpignore="true"
          data-form-type="other"
          onSubmit={handleSubmit}
        >
          <div className="booking-form__grid">
            <label className="booking-field booking-field--full">
              <span className="booking-field__label">Nombre completo</span>
              <input
                type="text"
                name="name"
                required
                maxLength={80}
                autoComplete="off"
                data-lpignore="true"
                data-form-type="other"
                placeholder="Ej. Carlos Mendoza"
                className="booking-field__input"
              />
            </label>

            <label className="booking-field">
              <span className="booking-field__label">Correo electrónico</span>
              <input
                type="email"
                name="email"
                required
                maxLength={120}
                autoComplete="off"
                data-lpignore="true"
                data-form-type="other"
                placeholder="carlos@ejemplo.com"
                className="booking-field__input"
              />
            </label>

            <label className="booking-field">
              <span className="booking-field__label">Teléfono</span>
              <input
                type="tel"
                name="phone"
                required
                maxLength={32}
                autoComplete="off"
                data-lpignore="true"
                data-form-type="other"
                placeholder="+34 600 000 000"
                className="booking-field__input"
              />
            </label>

            {isAppointment ? (
              <>
                <label className="booking-field">
                  <span className="booking-field__label">Concesionario</span>
                  <select
                    name="showroom"
                    defaultValue={SHOWROOMS[0]}
                    autoComplete="off"
                    className="booking-field__input booking-field__select"
                  >
                    {SHOWROOMS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="booking-field">
                  <span className="booking-field__label">Horario preferido</span>
                  <select
                    name="timeSlot"
                    defaultValue={TIME_SLOTS[0]}
                    autoComplete="off"
                    className="booking-field__input booking-field__select"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="booking-field booking-field--full">
                  <span className="booking-field__label">Fecha preferida</span>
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
                    Comentarios adicionales (opcional)
                  </span>
                  <textarea
                    name="notes"
                    rows={2}
                    maxLength={300}
                    autoComplete="off"
                    data-lpignore="true"
                    placeholder="Preferencias de acabado, financiación o preguntas para el agente..."
                    className="booking-field__input booking-field__textarea"
                  />
                </label>
              </>
            ) : (
              <>
                <label className="booking-field">
                  <span className="booking-field__label">Modelo preferido</span>
                  <select
                    name="variant"
                    defaultValue={VARIANTS[0]}
                    autoComplete="off"
                    className="booking-field__input booking-field__select"
                  >
                    {VARIANTS.map((variant) => (
                      <option key={variant} value={variant}>
                        {variant}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="booking-field">
                  <span className="booking-field__label">Fecha preferida</span>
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
                    Confirmo contar con licencia de conducir vigente para la
                    prueba de manejo.
                  </span>
                </label>
              </>
            )}
          </div>

          <div className="booking-form__footer">
            <p className="booking-form__note">
              Demostración de portafolio — no se guardan ni envían datos reales.
            </p>
            <button type="submit" className="pill-cta booking-form__submit">
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
});
