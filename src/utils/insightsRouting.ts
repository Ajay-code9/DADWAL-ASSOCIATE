import {
  INSIGHT_ARTICLES,
  type InsightArticle,
  type InsightCategory,
} from '../data/insightsData';

export const INSIGHTS_ROUTE_ROOT = '/insights';

export type InsightsRouteMatch =
  | { type: 'hub' }
  | { type: 'article'; slug: string }
  | null;

export function getInsightPathBySlug(slug: string): string {
  return `${INSIGHTS_ROUTE_ROOT}/${slug}`;
}

export function findInsightBySlug(slug: string | null | undefined): InsightArticle | null {
  if (!slug) return null;
  const normalized = slug.trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  return INSIGHT_ARTICLES.find((article) => article.slug === normalized) ?? null;
}

export function parseInsightsRoute(pathname: string): InsightsRouteMatch {
  const clean = pathname.trim().replace(/\/+$/, '');
  if (clean === INSIGHTS_ROUTE_ROOT) {
    return { type: 'hub' };
  }
  if (!clean.startsWith(`${INSIGHTS_ROUTE_ROOT}/`)) {
    return null;
  }
  const slug = clean.slice(INSIGHTS_ROUTE_ROOT.length + 1);
  if (!slug || slug.includes('/')) {
    return null;
  }
  return { type: 'article', slug: slug.toLowerCase() };
}

export function filterInsights(
  articles: InsightArticle[],
  category: InsightCategory | 'All',
  query: string
): InsightArticle[] {
  const normalizedQuery = query.trim().toLowerCase();
  return articles.filter((article) => {
    const matchesCategory = category === 'All' || article.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.excerpt.toLowerCase().includes(normalizedQuery) ||
      article.category.toLowerCase().includes(normalizedQuery) ||
      article.keyTakeaways.some((item) => item.toLowerCase().includes(normalizedQuery))
    );
  });
}

export function getRelatedInsights(
  currentSlug: string,
  limit = 3
): InsightArticle[] {
  const current = findInsightBySlug(currentSlug);
  const others = INSIGHT_ARTICLES.filter((item) => item.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  const sameCategory = others.filter((item) => item.category === current.category);
  const differentCategory = others.filter((item) => item.category !== current.category);
  return [...sameCategory, ...differentCategory].slice(0, limit);
}
