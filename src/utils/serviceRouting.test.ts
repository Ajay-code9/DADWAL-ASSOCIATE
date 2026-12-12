import test from 'node:test';
import assert from 'node:assert/strict';
import { HEADER_MENU_STRUCTURE } from '../data/navigationMenu';
import { ALL_SERVICE_PAGES } from '../data/servicePagesIndex';
import { getServiceQuickBrief } from '../data/serviceQuickBriefs';
import { findInsightBySlug } from './insightsRouting';
import {
  findServicePageBySlug,
  findServicePageByTitle,
  getRelatedServicePages,
  getServicePathBySlug,
  parseServiceSlugFromPath,
} from './serviceRouting';

test('every submenu item in HEADER_MENU_STRUCTURE maps to a dedicated bespoke service page', () => {
  const submenuTitles: string[] = [];
  for (const category of HEADER_MENU_STRUCTURE) {
    if (!category.columns) continue;
    for (const col of category.columns) {
      submenuTitles.push(...col.items);
    }
  }

  assert.equal(submenuTitles.length, 37);
  assert.equal(ALL_SERVICE_PAGES.length, 37);

  const seenSlugs = new Set<string>();
  for (const title of submenuTitles) {
    const page = findServicePageByTitle(title);
    assert.ok(page, `Missing dedicated service page for submenu item: "${title}"`);
    assert.equal(page.title, title);
    assert.match(page.slug, /^[a-z0-9-]+$/);
    assert.equal(seenSlugs.has(page.slug), false, `Duplicate slug detected: ${page.slug}`);
    seenSlugs.add(page.slug);
  }
});

test('all 37 service pages have complete UAE editorial content, FAQs, documents, and valid related slugs', () => {
  for (const page of ALL_SERVICE_PAGES) {
    assert.ok(page.heroHeadline.length > 15, `Short headline on ${page.slug}`);
    assert.ok(page.heroLead.length > 40, `Short heroLead on ${page.slug}`);
    assert.equal(page.keyFacts.length, 3, `Expected 3 keyFacts on ${page.slug}`);
    assert.equal(page.overviewParagraphs.length, 2, `Expected 2 overview paragraphs on ${page.slug}`);
    assert.ok(page.whoNeedsThis.length >= 4, `Expected >=4 whoNeedsThis items on ${page.slug}`);
    assert.ok(page.complianceHighlights.length >= 3, `Expected >=3 compliance highlights on ${page.slug}`);
    assert.equal(page.deliverables.length, 6, `Expected 6 deliverables on ${page.slug}`);
    assert.equal(page.processStages.length, 4, `Expected 4 process stages on ${page.slug}`);
    assert.ok(page.documentsRequired.length >= 4, `Expected >=4 required documents on ${page.slug}`);
    assert.equal(page.faqs.length, 4, `Expected 4 FAQs on ${page.slug}`);

    for (const relSlug of page.relatedSlugs) {
      const target = findServicePageBySlug(relSlug);
      assert.ok(target, `Broken relatedSlug "${relSlug}" referenced on ${page.slug}`);
      assert.notEqual(relSlug, page.slug, `Self-referencing relatedSlug on ${page.slug}`);
    }

    const related = getRelatedServicePages(page);
    assert.equal(related.length, 4, `Expected 4 resolved related pages on ${page.slug}`);
  }
});

test('parseServiceSlugFromPath resolves valid service URLs and rejects home or nested paths', () => {
  assert.equal(parseServiceSlugFromPath('/'), null);
  assert.equal(parseServiceSlugFromPath('/services/'), null);
  assert.equal(parseServiceSlugFromPath('/about'), null);
  assert.equal(parseServiceSlugFromPath('/services/vat-registration-trn-setup/extra'), null);

  const samplePath = getServicePathBySlug('vat-registration-trn-setup');
  assert.equal(samplePath, '/services/vat-registration-trn-setup');
  assert.equal(parseServiceSlugFromPath(samplePath), 'vat-registration-trn-setup');
  assert.equal(
    parseServiceSlugFromPath('/services/api-integration-erp-solutions/'),
    'api-integration-erp-solutions'
  );

  const resolved = findServicePageBySlug(parseServiceSlugFromPath(samplePath));
  assert.equal(resolved?.title, 'VAT Registration & TRN Setup');
});

test('all 37 service pages resolve quick briefs with 3 scope tiers and valid UAE insight cross-links', () => {
  for (const page of ALL_SERVICE_PAGES) {
    const brief = getServiceQuickBrief(page);
    assert.ok(brief.inSimpleTerms.length > 30, `Short inSimpleTerms on ${page.slug}`);
    assert.ok(brief.uaeAlertLabel.length > 5, `Missing uaeAlertLabel on ${page.slug}`);
    assert.ok(brief.uaeAlertText.length > 20, `Short uaeAlertText on ${page.slug}`);
    assert.equal(brief.tiers.length, 3, `Expected 3 engagement tiers on ${page.slug}`);
    for (const tier of brief.tiers) {
      assert.ok(tier.name.length > 2);
      assert.equal(tier.highlights.length, 3, `Expected 3 highlights on ${page.slug}/${tier.name}`);
    }
    if (brief.relatedInsightSlug) {
      assert.ok(
        findInsightBySlug(brief.relatedInsightSlug),
        `Broken relatedInsightSlug "${brief.relatedInsightSlug}" on ${page.slug}`
      );
    }
  }
});
