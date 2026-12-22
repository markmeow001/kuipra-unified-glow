// Markdown copies of journal articles, for AI agents that prefer plain text
// over HTML. Pure functions only, so they run under `node --test`.

export interface ArticleMarkdown {
  lang: 'en' | 'zh';
  title: string;
  description: string;
  /** Absolute URL of the HTML page, which stays the canonical version. */
  url: string;
  /** Category name in the article's language. */
  category: string;
  pubDate: Date;
  updatedDate?: Date;
  quickAnswer?: string;
  body: string;
  faq: { q: string; a: string }[];
  /** Absolute URL of the other language's .md file. */
  translationUrl?: string;
}

const LABELS = {
  en: {
    source: 'Source: ',
    publisher: 'Publisher: ',
    category: 'Category: ',
    published: 'Published: ',
    updated: 'Updated: ',
    translation: '繁體中文版: ',
    quickAnswer: 'The short answer',
    faq: 'Frequently Asked Questions',
  },
  zh: {
    source: '原文：',
    publisher: '發布者：',
    category: '分類：',
    published: '發布：',
    updated: '更新：',
    translation: 'English version：',
    quickAnswer: '快速答案',
    faq: '常見問題',
  },
} as const;

/** /blog/foo/ → /blog/foo.md */
export function markdownPath(htmlPath: string): string {
  return `${htmlPath.replace(/\/$/, '')}.md`;
}

/** Root-relative links only resolve on the site, so make them absolute. */
export function absolutizeLinks(markdown: string, site: string): string {
  return markdown
    .replace(/\]\(\/(?!\/)/g, `](${site}/`)
    .replace(/\b(href|src)="\/(?!\/)/g, `$1="${site}/`);
}

function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function articleToMarkdown(article: ArticleMarkdown, site: string): string {
  const label = LABELS[article.lang];
  const facts = [
    label.source + article.url,
    `${label.publisher}Kuipra Communications`,
    label.category + article.category,
    label.published + isoDate(article.pubDate),
    ...(article.updatedDate ? [label.updated + isoDate(article.updatedDate)] : []),
    ...(article.translationUrl ? [label.translation + article.translationUrl] : []),
  ];
  const faq = article.faq.map(({ q, a }) => `### ${q}\n\n${a}`);
  const sections = [
    `# ${article.title}`,
    `> ${article.description}`,
    facts.map((fact) => `- ${fact}`).join('\n'),
    ...(article.quickAnswer ? [`## ${label.quickAnswer}`, article.quickAnswer] : []),
    article.body.trim(),
    ...(faq.length > 0 ? [`## ${label.faq}`, ...faq] : []),
  ];
  return `${absolutizeLinks(sections.join('\n\n'), site)}\n`;
}
