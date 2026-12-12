import test from 'node:test';
import assert from 'node:assert/strict';
import { HEADER_MENU_STRUCTURE } from '../data/navigationMenu';
import {
  FIRM_PAGE_LINKS,
  getFirmPagePath,
  getStandalonePagePath,
  parseFirmPageRoute,
  parseStandalonePageRoute,
} from './firmRouting';

test('parseFirmPageRoute resolves dedicated firm pages cleanly and rejects unrelated paths', () => {
  assert.equal(parseFirmPageRoute('/about'), 'about');
  assert.equal(parseFirmPageRoute('/about/'), 'about');
  assert.equal(parseFirmPageRoute('/how-we-work'), 'how-we-work');
  assert.equal(parseFirmPageRoute('/api-scope-desk'), 'api-scope-desk');

  assert.equal(parseFirmPageRoute('/'), null);
  assert.equal(parseFirmPageRoute('/insights'), null);
  assert.equal(parseFirmPageRoute('/about/team'), null);
  assert.equal(parseFirmPageRoute('/services/vat-registration-trn-setup'), null);
});

test('FIRM_PAGE_LINKS exposes all 4 Our Firm pages with valid paths', () => {
  assert.equal(FIRM_PAGE_LINKS.length, 4);
  assert.equal(getFirmPagePath('about'), '/about');
  assert.equal(getFirmPagePath('insights'), '/insights');
  assert.equal(getFirmPagePath('how-we-work'), '/how-we-work');
  assert.equal(getFirmPagePath('api-scope-desk'), '/api-scope-desk');

  const ourFirmMenu = HEADER_MENU_STRUCTURE.find((item) => item.id === 'our-firm');
  assert.ok(ourFirmMenu?.aboutLinks);
  assert.equal(ourFirmMenu.aboutLinks.length, 4);
});

test('parseStandalonePageRoute resolves /contact and /get-a-quote cleanly', () => {
  assert.equal(parseStandalonePageRoute('/contact'), 'contact');
  assert.equal(parseStandalonePageRoute('/contact/'), 'contact');
  assert.equal(parseStandalonePageRoute('/get-a-quote'), 'scope-calculator');
  assert.equal(parseStandalonePageRoute('/get-a-quote/'), 'scope-calculator');
  assert.equal(parseStandalonePageRoute('/scope-calculator'), 'scope-calculator');

  assert.equal(parseStandalonePageRoute('/'), null);
  assert.equal(parseStandalonePageRoute('/about'), null);
  assert.equal(parseStandalonePageRoute('/contact/dubai'), null);

  assert.equal(getStandalonePagePath('contact'), '/contact');
  assert.equal(getStandalonePagePath('scope-calculator'), '/get-a-quote');

  const contactNav = HEADER_MENU_STRUCTURE.find((item) => item.id === 'contact');
  assert.equal(contactNav?.href, '/contact');
});
