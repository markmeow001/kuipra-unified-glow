/**
 * Checks that the built site (dist/) states company facts the same way on
 * every page. `npm run test:built` builds the site first.
 */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser';
import { FOUNDED } from '../../src/data/company.ts';

const DIST = fileURLToPath(new URL('../../dist/', import.meta.url));
/** The @id every page uses for Kuipra in its structured data. */
const ORG_ID = 'https://www.kuipra.ca/#organization';
/** Pages that describe the company itself: both homepages, both About pages. */
const COMPANY_PAGES = ['index.html', 'zh/index.html', 'about/index.html', 'zh/about/index.html'];

/** Every node in a JSON-LD value that is Kuipra and gives a founding date. */
function datedCompanyNodes(value) {
  if (!value || typeof value !== 'object') return [];
  const own = value['@id'] === ORG_ID && 'foundingDate' in value ? [value] : [];
  return [...own, ...Object.values(value).flatMap(datedCompanyNodes)];
}

/** Founding dates a built page gives for Kuipra in its structured data. */
function foundingDates(file) {
  const html = readFileSync(join(DIST, file), 'utf8');
  if (!html.includes('foundingDate')) return [];
  return parse(html)
    .querySelectorAll('script[type="application/ld+json"]')
    .flatMap((script) => datedCompanyNodes(JSON.parse(script.rawText)))
    .map((node) => String(node.foundingDate));
}

test('every page that gives Kuipra a founding date agrees with the company facts', () => {
  const pages = readdirSync(DIST, { recursive: true }).filter((file) => file.endsWith('.html'));
  const stated = pages.flatMap((file) => foundingDates(file).map((date) => ({ file, date })));
  const files = stated.map(({ file }) => file);
  for (const page of COMPANY_PAGES) {
    assert.ok(files.includes(page), `${page} should give Kuipra's founding date`);
  }
  // The homepage keeps its own hand-written copy, so it can drift from company.ts.
  const wrong = stated.filter(({ date }) => !date.startsWith(FOUNDED));
  assert.deepEqual(wrong, [], `pages whose founding date is not ${FOUNDED}`);
});
