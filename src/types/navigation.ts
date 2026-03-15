import type { ReactNode } from 'react';

export type Section = 'home' | 'cards' | 'payments' | 'credit' | 'account';

export interface NavItem {
  section: Section;
  label: string;
  path: string;
  icon: ReactNode;
}
