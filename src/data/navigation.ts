export type LegalDocType = 'terminos' | 'privacidad';

export type BookingMode = 'appointment' | 'test-drive';

export interface BookingConfirmation {
  readonly mode: BookingMode;
  readonly name: string;
  readonly date: string;
  readonly detail: string;
  readonly reference: string;
}
