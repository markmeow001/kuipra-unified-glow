/**
 * Guards the shared header against underlining the wrong link: a page marks
 * the link for its own section as current, in its own language, and a page
 * with no link of its own up there marks none. The underline is the
 * `nav-active` class. `npm run test:built` builds the site first.
 */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'node-html-parser';

const DIST = new URL('../../dist/', import.meta.url);
/** The header link that the pages in each top-level folder underline. */
const SECTION_LINK = {
  services: '/services/',
  // Industry pages have no header link of their own: they sit under Services.
  industries: '/services/',
  about: '/about/',
  blog: '/blog/',
  audit: '/audit/',
};
/** English pages have no prefix. A Chinese page underlines the Chinese link. */
const LANG_PREFIXES = ['', '/zh'];
/** The two homepages are hand-written, with a header of their own that marks sections as you scroll. */
const OWN_HEADER = ['/', '/zh/'];
/** Pages with no link of their own in the header. */
const NO_SECTION = ['/contact/', '/zh/contact/', '/404.html'];

/** Each section in each language: where its pages live and the link they underline. */
const SECTIONS = Object.entries(SECTION_LINK).flatMap(([folder, link]) =>
  LANG_PREFIXES.map((prefix) => ({ under: `${prefix}/${folder}/`, link: prefix + link })),
);

/** Every built page that uses the shared header, as a URL path: /about/ for about/index.html. */
const pages = readdirSync(DIST, { recursive: true })
  .filter((file) => file.endsWith('.html'))
  .map((file) => `/${file}`.replace(/index\.html$/, ''))
  .filter((path) => !OWN_HEADER.includes(path));

/** Hrefs of the header links a built page underlines. */
function underlined(path) {
  const file = new URL(`.${path.endsWith('/') ? `${path}index.html` : path}`, DIST);
  const links = parse(readFileSync(file, 'utf8')).querySelectorAll('nav .nav-links a');
  assert.ok(links.length, `${path} has no header links: does it still use the shared header?`);
  return links
    .filter((link) => link.classList.contains('nav-active'))
    .map((link) => link.getAttribute('href'));
}

/** What each of these pages underlines instead, for those that do not underline exactly `want`. */
function wrongHeaders(paths, want) {
  return paths.flatMap((path) => {
    const got = underlined(path);
    return got.join() === want.join() ? [] : [`${path} underlines ${got.join(' and ') || 'nothing'}`];
  });
}

test('a page underlines the header link for its own section, in its own language', () => {
  const wrong = SECTIONS.flatMap(({ under, link }) => {
    const inSection = pages.filter((path) => path.startsWith(under));
    assert.ok(inSection.length, `no pages are built under ${under}`);
    return wrongHeaders(inSection, [link]);
  });
  assert.deepEqual(wrong, [], 'pages that do not underline their own section, and only it');
});

test('a page with no section in the header underlines nothing', () => {
  const outside = pages.filter((path) => !SECTIONS.some(({ under }) => path.startsWith(under)));
  for (const path of NO_SECTION) {
    assert.ok(outside.includes(path), `${path} should be a built page outside every section`);
  }
  assert.deepEqual(wrongHeaders(outside, []), [], 'pages that underline a section they are not in');
});
