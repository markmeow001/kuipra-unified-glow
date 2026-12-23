import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { SERVICES } from '../src/data/services/index.ts';
import { pickServicePosts, serviceFacts, serviceFaq } from '../src/lib/service-page.ts';

const LANGS = ['en', 'zh'];
const CITY = { en: 'Vancouver', zh: '溫哥華' };
const TEAM = ['Charlene Ling', 'Robert Chu', 'Josh Hung'];
const AREAS = {
  en: ['Vancouver', 'Burnaby', 'Richmond', 'Surrey'],
  zh: ['溫哥華', '本拿比', '列治文', '素里'],
};

/** Every service page, labelled for failure messages. */
const pages = SERVICES.flatMap((service) =>
  LANGS.map((lang) => ({ service, lang, label: `${lang}/${service.slug}` })),
);

/** A stand-in service with one question of its own per language. */
const locale = (q, a) => ({
  name: 'Fixture',
  heading: 'Fixture in Vancouver',
  lede: 'Kuipra runs the fixture service in Vancouver.',
  metaTitle: 'Fixture',
  metaDescription: 'Fixture.',
  tagline: 'Fixture',
  intro: 'Fixture.',
  pains: [],
  deliverables: [],
  process: [],
  faq: [{ q, a }],
});
const fixture = {
  slug: 'fixture',
  formValue: 'Fixture',
  related: [],
  en: locale('Own question?', 'Own answer.'),
  zh: locale('自己的問題？', '自己的答案。'),
};

/** Live posts as the site lists them: one language, newest first. */
const livePosts = (lang, slugs) => slugs.map((slug) => ({ id: `${lang}/${slug}` }));
const slugsOf = (posts) => posts.map((post) => post.id.split('/')[1]);

test('every service heading names the city', () => {
  for (const { service, lang, label } of pages) {
    const heading = service[lang].heading ?? '';
    assert.ok(
      heading.includes(CITY[lang]),
      `${label} heading should contain ${CITY[lang]}, got "${heading}"`,
    );
  }
});

test('every service opens with a sentence that names Kuipra and the city', () => {
  for (const { service, lang, label } of pages) {
    const lede = service[lang].lede ?? '';
    assert.ok(lede.includes('Kuipra'), `${label} lede should name Kuipra, got "${lede}"`);
    assert.ok(
      lede.includes(CITY[lang]),
      `${label} lede should name ${CITY[lang]}, got "${lede}"`,
    );
  }
});

test('no two services share an opening sentence', () => {
  for (const lang of LANGS) {
    const ledes = SERVICES.map((service) => service[lang].lede);
    assert.equal(new Set(ledes).size, SERVICES.length, `${lang} ledes repeat`);
  }
});

test('service facts give the area, languages, founding year, team, phone and email', () => {
  const want = {
    en: [...AREAS.en, 'English', 'Chinese', '2025', ...TEAM, '672-964-1888', 'info@kuipra.ca'],
    zh: [...AREAS.zh, '英文', '繁體中文', '2025', ...TEAM, '672-964-1888', 'info@kuipra.ca'],
  };
  for (const lang of LANGS) {
    const text = serviceFacts(lang)
      .map((row) => `${row.label} ${row.value}`)
      .join('\n');
    for (const fact of want[lang]) {
      assert.ok(text.includes(fact), `${lang} facts should include ${fact}`);
    }
  }
});

test('phone and email facts are links a visitor can tap', () => {
  for (const lang of LANGS) {
    const rows = serviceFacts(lang);
    assert.equal(
      rows.find((row) => row.value === '672-964-1888')?.href,
      'tel:+16729641888',
    );
    assert.equal(
      rows.find((row) => row.value === 'info@kuipra.ca')?.href,
      'mailto:info@kuipra.ca',
    );
  }
});

test('serviceFaq keeps the service questions first, then adds where Kuipra works and who is on the team', () => {
  const own = { en: fixture.en.faq[0], zh: fixture.zh.faq[0] };
  for (const lang of LANGS) {
    const faq = serviceFaq(fixture, lang);
    assert.equal(faq.length, 3, `${lang} should have 1 own + 2 shared questions`);
    assert.deepEqual(faq[0], own[lang]);
    for (const area of AREAS[lang]) {
      assert.ok(faq[1].a.includes(area), `${lang} area answer should name ${area}`);
    }
    for (const name of TEAM) {
      assert.ok(faq[2].a.includes(name), `${lang} team answer should name ${name}`);
    }
  }
});

test('serviceFaq does not change the service it is given', () => {
  const before = structuredClone(fixture);
  serviceFaq(fixture, 'en');
  serviceFaq(fixture, 'zh');
  assert.deepEqual(fixture, before);
});

test('every service page adds the two shared questions without repeating one', () => {
  for (const { service, lang, label } of pages) {
    const questions = serviceFaq(service, lang).map((item) => item.q);
    assert.equal(questions.length, service[lang].faq.length + 2, `${label} question count`);
    assert.equal(new Set(questions).size, questions.length, `${label} repeats a question`);
  }
});

test('every journal article a service points at exists in both languages', () => {
  for (const service of SERVICES) {
    const slugs = [...service.related, ...(service.caseStudy ? [service.caseStudy] : [])];
    for (const slug of slugs) {
      for (const lang of LANGS) {
        const file = new URL(`../src/content/blog/${lang}/${slug}.md`, import.meta.url);
        assert.ok(existsSync(file), `${service.slug} points at missing ${lang}/${slug}`);
      }
    }
  }
});

test('a service shows its case study only when that article is live', () => {
  const service = { related: [], caseStudy: 'client-story' };
  const live = livePosts('zh', ['newest', 'client-story', 'older']);
  assert.equal(pickServicePosts(service, 'zh', live).caseStudy?.id, 'zh/client-story');

  const notPublishedYet = livePosts('zh', ['newest', 'older']);
  assert.equal(pickServicePosts(service, 'zh', notPublishedYet).caseStudy, undefined);

  assert.equal(pickServicePosts({ related: [] }, 'zh', live).caseStudy, undefined);
});

test('related articles are the ones the service names, in that order, then the newest others, four in all', () => {
  const service = { related: ['guide-b', 'guide-a'] };
  const live = livePosts('en', ['newest', 'guide-a', 'second', 'guide-b', 'third', 'fourth']);
  assert.deepEqual(slugsOf(pickServicePosts(service, 'en', live).related), [
    'guide-b',
    'guide-a',
    'newest',
    'second',
  ]);
});

test('a named article that is not live is left out, never linked', () => {
  const service = { related: ['scheduled-guide', 'guide-a'] };
  const live = livePosts('en', ['newest', 'guide-a']);
  assert.deepEqual(slugsOf(pickServicePosts(service, 'en', live).related), ['guide-a', 'newest']);
});

test('the case study is not repeated among the related articles', () => {
  const live = livePosts('en', ['client-story', 'newest', 'second', 'third', 'fourth']);
  const filled = pickServicePosts({ related: [], caseStudy: 'client-story' }, 'en', live);
  assert.deepEqual(slugsOf(filled.related), ['newest', 'second', 'third', 'fourth']);

  const alsoNamed = { related: ['client-story', 'second'], caseStudy: 'client-story' };
  assert.deepEqual(slugsOf(pickServicePosts(alsoNamed, 'en', live).related), [
    'second',
    'newest',
    'third',
    'fourth',
  ]);
});

test('picking articles does not change the list it reads from', () => {
  const live = livePosts('en', ['newest', 'guide-a', 'client-story']);
  const before = structuredClone(live);
  pickServicePosts({ related: ['guide-a'], caseStudy: 'client-story' }, 'en', live);
  assert.deepEqual(live, before);
});
