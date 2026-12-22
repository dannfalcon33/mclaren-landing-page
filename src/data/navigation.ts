export interface SiteNavItem {
  readonly label: string;
  readonly href: string;
}

export const SITE_NAV_ITEMS: readonly SiteNavItem[] = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Diseño', href: '#diseno' },
  { label: 'Tecnología', href: '#tecnologia' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Concesionario', href: '#concesionarios' },
];

export type LegalDocType = 'terminos' | 'privacidad';

export type BookingMode = 'appointment' | 'test-drive';

export interface BookingConfirmation {
  readonly mode: BookingMode;
  readonly name: string;
  readonly date: string;
  readonly detail: string;
  readonly reference: string;
}
