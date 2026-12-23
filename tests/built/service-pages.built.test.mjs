/**
 * Checks on the built site (dist/), for what only shows up after rendering:
 * headings, the facts block, FAQ markup and links.
 * `npm run test:built` builds the site first, so it never reads a stale dist/.
 */
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'node-html-parser';
import { SERVICES } from '../../src/data/services/index.ts';

const DIST = new URL('../../dist/', import.meta.url);
const LANGS = ['en', 'zh'];
const CITY = { en: 'Vancouver', zh: '溫哥華' };
const CASE_STUDY = 'level-best-concrete-lifting-case-study';
const XHS_GUIDE = 'xiaohongshu-marketing-vancouver';
/** Services the Level Best work is an example of. */
const DEMONSTRATED = [
  'local-seo-geo',
  'chinese-marketing',
  'content-creation',
  'social-media-management',
];

const prefix = (lang) => (lang === 'zh' ? '/zh' : '');

function page(path) {
  const file = new URL(`.${path}index.html`, DIST);
  assert.ok(existsSync(file), `${path} is not built. Run "npm run build" first.`);
  return parse(readFileSync(file, 'utf8'));
}

const servicePath = (slug, lang) => `${prefix(lang)}/services/${slug}/`;

/** Every built service page, with its main content block. */
const servicePages = SERVICES.flatMap(({ slug }) =>
  LANGS.map((lang) => {
    const path = servicePath(slug, lang);
    return { slug, lang, path, main: page(path).querySelector('.svc'), root: page(path) };
  }),
);

const only = (slugs) => servicePages.filter((p) => slugs.includes(p.slug));

test('each service page has one H1 and it names the city', () => {
  for (const { path, lang, root } of servicePages) {
    const headings = root.querySelectorAll('h1');
    assert.equal(headings.length, 1, `${path} should have exactly one H1`);
    assert.ok(
      headings[0].text.includes(CITY[lang]),
      `${path} H1 should contain ${CITY[lang]}, got "${headings[0].text}"`,
    );
  }
});

test('the paragraph right after the H1 names Kuipra and the city', () => {
  for (const { path, lang, root } of servicePages) {
    const first = root.querySelector('h1').nextElementSibling;
    assert.equal(first?.tagName, 'P', `${path} should have a paragraph right after the H1`);
    assert.ok(first.text.includes('Kuipra'), `${path} first paragraph should name Kuipra`);
    assert.ok(
      first.text.includes(CITY[lang]),
      `${path} first paragraph should name ${CITY[lang]}`,
    );
  }
});

test('each service page shows the company facts, with phone and email as links', () => {
  const want = {
    en: ['Burnaby', 'Richmond', 'Surrey', '2025', 'Charlene Ling'],
    zh: ['本拿比', '列治文', '素里', '2025', 'Charlene Ling'],
  };
  for (const { path, lang, main } of servicePages) {
    const facts = main.querySelector('.svc-facts');
    assert.ok(facts, `${path} should have a facts block`);
    for (const fact of want[lang]) {
      assert.ok(facts.text.includes(fact), `${path} facts should include ${fact}`);
    }
    assert.equal(
      facts.querySelector('a[href="tel:+16729641888"]')?.text.trim(),
      '672-964-1888',
      `${path} phone link`,
    );
    assert.equal(
      facts.querySelector('a[href="mailto:info@kuipra.ca"]')?.text.trim(),
      'info@kuipra.ca',
      `${path} email link`,
    );
  }
});

test('the visible FAQ and the FAQPage structured data list the same questions and answers', () => {
  for (const { path, root, main } of servicePages) {
    const visible = main.querySelectorAll('.svc-faq details').map((item) => ({
      q: item.querySelector('summary').text.trim(),
      a: item.querySelector('p').text.trim(),
    }));
    const faqPage = root
      .querySelectorAll('script[type="application/ld+json"]')
      .map((script) => JSON.parse(script.rawText))
      .find((data) => data['@type'] === 'FAQPage');
    assert.ok(faqPage, `${path} should have FAQPage structured data`);
    const structured = faqPage.mainEntity.map((item) => ({
      q: item.name,
      a: item.acceptedAnswer.text,
    }));
    assert.deepEqual(visible, structured, `${path} FAQ markup and structured data differ`);
    assert.ok(visible.length >= 5, `${path} should have at least 5 questions, has ${visible.length}`);
  }
});

test('services the Level Best work demonstrates show it as a case card, in the page language', () => {
  for (const { path, lang, main } of only(DEMONSTRATED)) {
    const href = `${prefix(lang)}/blog/${CASE_STUDY}/`;
    assert.ok(
      main.querySelector(`.svc-case a[href="${href}"]`),
      `${path} should show a case card linking to ${href} (is the case study still published?)`,
    );
  }
});

test('services without a case study show no case card', () => {
  const without = servicePages.filter((p) => !DEMONSTRATED.includes(p.slug));
  assert.equal(without.length, 4, 'brand-strategy and web-design, in two languages');
  for (const { path, main } of without) {
    assert.equal(main.querySelector('.svc-case'), null, `${path} should not show a case card`);
  }
});

test('the social and Chinese-market pages say Kuipra takes on Xiaohongshu account management', () => {
  const phrase = { en: 'Xiaohongshu (RED) account management', zh: '小紅書代操' };
  for (const { path, lang, main } of only(['social-media-management', 'chinese-marketing'])) {
    assert.ok(main.text.includes(phrase[lang]), `${path} should say "${phrase[lang]}"`);
    const guide = `${prefix(lang)}/blog/${XHS_GUIDE}/`;
    assert.ok(main.querySelector(`a[href="${guide}"]`), `${path} should link to ${guide}`);
  }
});

test('the Xiaohongshu guide links to the service pages that take it on', () => {
  for (const lang of LANGS) {
    const path = `${prefix(lang)}/blog/${XHS_GUIDE}/`;
    const body = page(path).querySelector('.prose');
    for (const slug of ['chinese-marketing', 'social-media-management']) {
      const href = servicePath(slug, lang);
      assert.ok(body.querySelector(`a[href="${href}"]`), `${path} should link to ${href}`);
    }
  }
});

test('Chinese service copy uses the other words people search with', () => {
  // The page's own copy only: article titles in the related row do not count.
  const text = servicePages
    .filter((p) => p.lang === 'zh')
    .flatMap((p) => ['.svc-head', '.svc-faq'].map((part) => p.main.querySelector(part).text))
    .join('\n');
  for (const term of ['代運營', '營銷', '推廣', '網站設計']) {
    assert.ok(text.includes(term), `no Chinese service page mentions ${term}`);
  }
});
