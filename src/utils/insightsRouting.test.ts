import test from 'node:test';
import assert from 'node:assert/strict';
import { INSIGHT_ARTICLES } from '../data/insightsData';
import { findServicePageBySlug } from './serviceRouting';
import {
  filterInsights,
  findInsightBySlug,
  getInsightPathBySlug,
  getRelatedInsights,
  parseInsightsRoute,
} from './insightsRouting';

test('all 12 client-specified UAE insight articles include mandatory attribution, dates, official sources, and valid service links', () => {
  assert.equal(INSIGHT_ARTICLES.length, 12);

  const seenSlugs = new Set<string>();
  for (const article of INSIGHT_ARTICLES) {
    assert.match(article.slug, /^[a-z0-9-]+$/);
    assert.equal(seenSlugs.has(article.slug), false, `Duplicate insight slug: ${article.slug}`);
    seenSlugs.add(article.slug);

    assert.ok(article.authorName.length > 3, `Missing author on ${article.slug}`);
    assert.ok(article.reviewerName.length > 3, `Missing reviewer on ${article.slug}`);
    assert.ok(article.publishedDate.length > 5, `Missing publishedDate on ${article.slug}`);
    assert.ok(article.lastUpdatedDate.length > 5, `Missing lastUpdatedDate on ${article.slug}`);
    assert.ok(article.officialReferences.length >= 1, `Missing official references on ${article.slug}`);
    assert.ok(article.keyTakeaways.length >= 3, `Expected >=3 takeaways on ${article.slug}`);
    assert.ok(article.sections.length >= 1, `Missing sections on ${article.slug}`);
    assert.ok(article.relatedServiceSlugs.length >= 2, `Expected >=2 internal service links on ${article.slug}`);

    for (const serviceSlug of article.relatedServiceSlugs) {
      const linkedService = findServicePageBySlug(serviceSlug);
      assert.ok(
        linkedService,
        `Broken internal service link "${serviceSlug}" referenced in insight "${article.slug}"`
      );
    }
  }
});

test('parseInsightsRoute resolves hub, valid article slugs, and rejects unrelated or nested paths', () => {
  assert.deepEqual(parseInsightsRoute('/insights'), { type: 'hub' });
  assert.deepEqual(parseInsightsRoute('/insights/'), { type: 'hub' });

  const samplePath = getInsightPathBySlug('uae-einvoicing-implementation-requirements-important-dates');
  assert.deepEqual(parseInsightsRoute(samplePath), {
    type: 'article',
    slug: 'uae-einvoicing-implementation-requirements-important-dates',
  });

  assert.equal(parseInsightsRoute('/'), null);
  assert.equal(parseInsightsRoute('/services/quarterly-vat201-return-filing'), null);
  assert.equal(parseInsightsRoute('/insights/a/b'), null);
});

test('filterInsights and getRelatedInsights filter accurately by category and keyword', () => {
  const vatArticles = filterInsights(INSIGHT_ARTICLES, 'UAE VAT', '');
  assert.ok(vatArticles.length >= 1);
  assert.ok(vatArticles.every((a) => a.category === 'UAE VAT'));

  const odooSearch = filterInsights(INSIGHT_ARTICLES, 'All', 'odoo');
  assert.ok(odooSearch.some((a) => a.slug === 'odoo-accounting-support-business-financial-management'));

  const first = INSIGHT_ARTICLES[0];
  assert.equal(findInsightBySlug(first.slug)?.title, first.title);

  const related = getRelatedInsights(first.slug, 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((item) => item.slug !== first.slug));
});
