import {
  ALL_SERVICE_PAGES,
  SERVICE_PAGES_BY_SLUG,
  SERVICE_PAGES_BY_TITLE,
} from '../data/servicePagesIndex';
import { type ServiceCategoryName, type ServicePageData } from '../data/servicePageTypes';

export const SERVICE_ROUTE_PREFIX = '/services/';

export function slugifyServiceTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getServicePathBySlug(slug: string): string {
  return `${SERVICE_ROUTE_PREFIX}${slug}`;
}

export function findServicePageBySlug(slug: string | null | undefined): ServicePageData | null {
  if (!slug) return null;
  const normalized = slug.trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  return SERVICE_PAGES_BY_SLUG[normalized] ?? null;
}

export function findServicePageByTitle(title: string): ServicePageData | null {
  const exact = SERVICE_PAGES_BY_TITLE[title.trim().toLowerCase()];
  if (exact) return exact;
  const derivedSlug = slugifyServiceTitle(title);
  return SERVICE_PAGES_BY_SLUG[derivedSlug] ?? null;
}

export function parseServiceSlugFromPath(pathname: string): string | null {
  const clean = pathname.trim().replace(/\/+$/, '');
  if (!clean.startsWith(SERVICE_ROUTE_PREFIX)) {
    return null;
  }
  const slug = clean.slice(SERVICE_ROUTE_PREFIX.length);
  if (!slug || slug.includes('/')) {
    return null;
  }
  return slug.toLowerCase();
}

export function getRelatedServicePages(page: ServicePageData): ServicePageData[] {
  const explicit = page.relatedSlugs
    .map((slug) => SERVICE_PAGES_BY_SLUG[slug])
    .filter((item): item is ServicePageData => Boolean(item && item.slug !== page.slug));

  if (explicit.length >= 4) {
    return explicit.slice(0, 4);
  }

  const seen = new Set<string>([page.slug, ...explicit.map((item) => item.slug)]);
  const sameCategory = ALL_SERVICE_PAGES.filter(
    (candidate) => candidate.category === page.category && !seen.has(candidate.slug)
  );

  return [...explicit, ...sameCategory].slice(0, 4);
}

export function getServicePagesByCategory(category: ServiceCategoryName): ServicePageData[] {
  return ALL_SERVICE_PAGES.filter((page) => page.category === category);
}
