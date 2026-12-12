import { type ServiceCategoryName, type ServicePageData } from './servicePageTypes';
import { TAX_SERVICE_PAGES } from './servicesTax';
import { BOOKKEEPING_SERVICE_PAGES } from './servicesBookkeeping';
import { ADVISORY_SERVICE_PAGES } from './servicesAdvisory';
import { AUDIT_SERVICE_PAGES } from './servicesAudit';

export const ALL_SERVICE_PAGES: ServicePageData[] = [
  ...TAX_SERVICE_PAGES,
  ...BOOKKEEPING_SERVICE_PAGES,
  ...ADVISORY_SERVICE_PAGES,
  ...AUDIT_SERVICE_PAGES,
];

export const SERVICE_PAGES_BY_SLUG: Record<string, ServicePageData> = Object.fromEntries(
  ALL_SERVICE_PAGES.map((page) => [page.slug, page])
);

export const SERVICE_PAGES_BY_TITLE: Record<string, ServicePageData> = Object.fromEntries(
  ALL_SERVICE_PAGES.map((page) => [page.title.toLowerCase(), page])
);

export const SERVICE_CATEGORIES_ORDER: ServiceCategoryName[] = [
  'Tax & E-Invoicing',
  'Bookkeeping & MIS',
  'Advisory & Setup',
  'Audit & Compliance',
];
