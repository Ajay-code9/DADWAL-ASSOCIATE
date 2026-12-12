export type FirmPageId = 'about' | 'insights' | 'how-we-work' | 'api-scope-desk';

export interface FirmPageLink {
  id: FirmPageId;
  path: string;
  label: string;
  shortLabel: string;
  detail: string;
}

export const FIRM_PAGE_LINKS: FirmPageLink[] = [
  {
    id: 'about',
    path: '/about',
    label: 'About Dadwal & Associate',
    shortLabel: 'About the Firm',
    detail: '15 years of experience, mission, values, and leadership in Dubai',
  },
  {
    id: 'insights',
    path: '/insights',
    label: 'UAE Tax & Accounting Insights',
    shortLabel: 'UAE Insights (12)',
    detail: '12 practical guides on VAT, Corporate Tax, bookkeeping & e-invoicing',
  },
  {
    id: 'how-we-work',
    path: '/how-we-work',
    label: 'How We Work & Industries',
    shortLabel: 'How We Work & Sectors',
    detail: 'Structured 6-step process across seven core UAE operating sectors',
  },
  {
    id: 'api-scope-desk',
    path: '/api-scope-desk',
    label: 'API Integration & Scope Desk',
    shortLabel: 'API & Scope Desk',
    detail: 'Readiness check, UAE statutory calendar, and scope estimator',
  },
];

export function parseFirmPageRoute(pathname: string): Exclude<FirmPageId, 'insights'> | null {
  const clean = pathname.trim().replace(/\/+$/, '') || '/';
  if (clean === '/about') return 'about';
  if (clean === '/how-we-work') return 'how-we-work';
  if (clean === '/api-scope-desk') return 'api-scope-desk';
  return null;
}

export function getFirmPagePath(id: FirmPageId): string {
  const match = FIRM_PAGE_LINKS.find((item) => item.id === id);
  return match ? match.path : '/';
}

export type StandalonePageId = 'contact' | 'scope-calculator';

export const STANDALONE_PAGE_PATHS: Record<StandalonePageId, string> = {
  contact: '/contact',
  'scope-calculator': '/get-a-quote',
};

export function parseStandalonePageRoute(pathname: string): StandalonePageId | null {
  const clean = pathname.trim().replace(/\/+$/, '') || '/';
  if (clean === '/contact') return 'contact';
  if (clean === '/get-a-quote' || clean === '/scope-calculator') return 'scope-calculator';
  return null;
}

export function getStandalonePagePath(id: StandalonePageId): string {
  return STANDALONE_PAGE_PATHS[id];
}
