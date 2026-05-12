import type { UserRole } from "../../types/common";

export const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 text-label-bold font-bold uppercase tracking-wider transition-colors ${
    isActive ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
  }`;

export const navLinks: Record<UserRole, { label: string; to: string }[]> = {
  VIEWER: [
    { label: 'Home', to: '/home' },
    { label: 'Screenings', to: '/screenings' },
    { label: 'My Tickets', to: '/my-tickets' },
  ],
  CASHIER: [
    { label: 'Today', to: '/today' },
    { label: 'Operations', to: '/operations' },
  ],
  ADMIN: [
    { label: 'Movies', to: '/movies' },
    { label: 'Halls', to: '/halls' },
    { label: 'Schedule', to: '/schedule' },
    { label: 'Reports', to: '/reports' },
  ],
};

export const guestLinks = [
  { label: 'Home', to: '/home' },
  { label: 'Screenings', to: '/screenings' },
];

export const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-3 text-label-bold font-bold uppercase tracking-wider rounded transition-colors ${
    isActive
      ? 'text-primary bg-surface-container'
      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
  }`;