import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CATEGORIES } from '../src/data/categories.ts';
import { INDUSTRIES } from '../src/data/industries.ts';
import { SERVICES } from '../src/data/services/index.ts';
import { buildLlmsTxt } from '../src/lib/llms.ts';
import {
  absolutizeLinks,
  articleToMarkdown,
  markdownPath,
} from '../src/lib/markdown.ts';

const SITE = 'https://www.kuipra.ca';

const article = {
  lang: 'en',
  title: 'A guide',
  description: 'What the guide covers.',
  url: `${SITE}/blog/a-guide/`,
  category: 'AI Marketing',
  pubDate: new Date('2026-12-01T00:00:00Z'),
  body: 'Intro with [a link](/blog/other/).\n\n## Part one\n\nText.\n',
  faq: [],
};

test('markdownPath maps an article page to its .md file', () => {
  assert.equal(markdownPath('/blog/a-guide/'), '/blog/a-guide.md');
  assert.equal(markdownPath('/zh/blog/a-guide/'), '/zh/blog/a-guide.md');
});

test('absolutizeLinks rewrites root-relative links and images only', () => {
  const input = [
    '[in](/blog/x/#part) ![img](/blog-images/x.jpg) <a href="/audit/">a</a>',
    '[out](https://example.com/a) [anchor](#top) [proto](//cdn.example.com/x)',
  ].join('\n');
  assert.equal(
    absolutizeLinks(input, SITE),
    [
      `[in](${SITE}/blog/x/#part) ![img](${SITE}/blog-images/x.jpg) <a href="${SITE}/audit/">a</a>`,
      '[out](https://example.com/a) [anchor](#top) [proto](//cdn.example.com/x)',
    ].join('\n'),
  );
});

test('articleToMarkdown writes title, source facts and body', () => {
  const md = articleToMarkdown(article, SITE);
  assert.ok(md.startsWith('# A guide\n\n> What the guide covers.\n'));
  assert.match(md, /- Source: https:\/\/www\.kuipra\.ca\/blog\/a-guide\/\n/);
  assert.match(md, /- Published: 2026-12-01\n/);
  assert.match(md, /- Publisher: Kuipra Communications\n/);
  assert.ok(md.includes(`[a link](${SITE}/blog/other/)`));
  assert.ok(md.endsWith('Text.\n'));
});

test('articleToMarkdown leaves out sections the article does not have', () => {
  const md = articleToMarkdown(article, SITE);
  assert.doesNotMatch(md, /Updated|short answer|Frequently Asked|undefined/);
});

test('articleToMarkdown includes answer, FAQ, update date and translation', () => {
  const md = articleToMarkdown(
    {
      ...article,
      lang: 'zh',
      updatedDate: new Date('2026-12-21T00:00:00Z'),
      quickAnswer: '先做這個。',
      faq: [{ q: '要多久？', a: '看情況。' }],
      translationUrl: `${SITE}/blog/a-guide.md`,
    },
    SITE,
  );
  assert.match(md, /- 更新：2026-12-21\n/);
  assert.match(md, /## 快速答案\n\n先做這個。\n/);
  assert.match(md, /## 常見問題\n\n### 要多久？\n\n看情況。\n/);
  assert.ok(md.includes(`${SITE}/blog/a-guide.md`));
});

const llms = buildLlmsTxt({
  site: SITE,
  services: SERVICES,
  industries: INDUSTRIES,
  categories: CATEGORIES,
  posts: {
    en: [{ title: 'Guide [2027]', path: '/blog/a-guide/', category: 'ai-marketing' }],
    zh: [{ title: '指南', path: '/zh/blog/a-guide/', category: 'ai-marketing' }],
  },
});

test('llms.txt lists every service and industry page in both languages', () => {
  for (const { slug } of SERVICES) {
    assert.ok(llms.includes(`${SITE}/services/${slug}/`), slug);
    assert.ok(llms.includes(`${SITE}/zh/services/${slug}/`), slug);
  }
  for (const { slug } of INDUSTRIES) {
    assert.ok(llms.includes(`${SITE}/industries/${slug}/`), slug);
    assert.ok(llms.includes(`${SITE}/zh/industries/${slug}/`), slug);
  }
});

test('llms.txt names every service in the key facts', () => {
  const facts = llms.split('## ')[0];
  for (const { en } of SERVICES) assert.ok(facts.includes(en.name), en.name);
});

test('llms.txt links articles to their .md files, grouped by category', () => {
  assert.ok(llms.includes('## Articles in English: AI Marketing'));
  assert.ok(llms.includes(`- [Guide \\[2027\\]](${SITE}/blog/a-guide.md)`));
  assert.ok(llms.includes(`- [指南](${SITE}/zh/blog/a-guide.md)`));
  assert.doesNotMatch(llms, /Case Studies|undefined/);
});
