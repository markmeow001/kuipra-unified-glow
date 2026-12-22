// Builds /llms.txt (https://llmstxt.org). Services, industries and articles
// come from the site's own data, so the file can't drift from the pages.
// Pure functions only, so they run under `node --test`.
import type { CategorySlug } from '../data/categories';
import type { Industry } from '../data/industries';
import type { Service } from '../data/services';
import { markdownPath } from './markdown.ts';

export interface LlmsArticle {
  title: string;
  /** Path of the HTML page, e.g. /blog/foo/ */
  path: string;
  category: CategorySlug;
}

export interface LlmsInput {
  site: string;
  services: Service[];
  industries: Industry[];
  categories: Record<CategorySlug, { en: string; zh: string }>;
  posts: Record<'en' | 'zh', LlmsArticle[]>;
}

const ARTICLE_HEADING = {
  en: 'Articles in English: ',
  zh: '繁體中文文章：',
} as const;

function link(text: string, url: string): string {
  return `[${text.replace(/[[\]]/g, '\\$&')}](${url})`;
}

function section(heading: string, lines: string[]): string {
  return `## ${heading}\n\n${lines.join('\n')}`;
}

function intro({ site, services }: LlmsInput): string {
  return `# Kuipra Communications

> Kuipra Communications is a bilingual (English / Traditional Chinese) marketing agency in Greater Vancouver, British Columbia, Canada. It handles social media, content, brand strategy, local SEO and AI search optimization (GEO), Chinese-market marketing and web design for businesses across Greater Vancouver and BC.

Key facts:
- Location: Vancouver, BC, Canada
- Services: ${services.map(({ en }) => en.name).join('; ')}; event and influencer marketing
- Languages: English and Traditional Chinese
- Contact: info@kuipra.ca
- Instagram: https://www.instagram.com/kuipra_communications/

Every journal article below links to its Markdown version. Drop ".md" from the address for the web page, which is the version to cite.

${section('Main pages', [
  `- ${link('Home', `${site}/`)}: services, team, and selected work · ${link('中文首頁', `${site}/zh/`)}`,
  `- ${link('About', `${site}/about/`)}: who we are, team, service area · ${link('關於我們', `${site}/zh/about/`)}`,
  `- ${link('Contact', `${site}/contact/`)}: email, form, service area · ${link('聯絡我們', `${site}/zh/contact/`)}`,
  `- ${link('Free AI visibility check', `${site}/audit/`)}: a free written summary of how a business appears in Google Search, Google Maps, ChatGPT, Gemini and Copilot, in English and Chinese, with the top fixes in priority order · ${link('免費 AI 能見度健檢', `${site}/zh/audit/`)}`,
])}`;
}

function articleSections({ site, categories, posts }: LlmsInput, lang: 'en' | 'zh'): string[] {
  return (Object.keys(categories) as CategorySlug[]).flatMap((slug) => {
    const inCategory = posts[lang].filter(({ category }) => category === slug);
    if (inCategory.length === 0) return [];
    return section(
      ARTICLE_HEADING[lang] + categories[slug][lang],
      inCategory.map(({ title, path }) => `- ${link(title, site + markdownPath(path))}`),
    );
  });
}

export function buildLlmsTxt(input: LlmsInput): string {
  const { site, services, industries } = input;
  const sections = [
    intro(input),
    section(
      'Services',
      services.map(
        ({ slug, en, zh }) =>
          `- ${link(en.name, `${site}/services/${slug}/`)}: ${en.metaDescription} · ${link(zh.name, `${site}/zh/services/${slug}/`)}`,
      ),
    ),
    section(
      'Industries',
      industries.map(
        ({ slug, en, zh }) =>
          `- ${link(en.heading, `${site}/industries/${slug}/`)}: ${en.metaDescription} · ${link(zh.heading, `${site}/zh/industries/${slug}/`)}`,
      ),
    ),
    section('Journal', [
      `- ${link('The Kuipra Journal (English)', `${site}/blog/`)} · ${link('RSS', `${site}/rss.xml`)}`,
      `- ${link('Kuipra 專欄（繁體中文）', `${site}/zh/blog/`)} · ${link('RSS', `${site}/zh/rss.xml`)}`,
    ]),
    ...articleSections(input, 'en'),
    ...articleSections(input, 'zh'),
  ];
  return `${sections.join('\n\n')}\n`;
}
