import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkCjkFriendly from 'remark-cjk-friendly';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.kuipra.ca',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Static pages served from public/ are invisible to Astro's route
      // graph, so they must be listed by hand here.
      customPages: ['https://www.kuipra.ca/', 'https://www.kuipra.ca/zh/'],
    }),
  ],
  build: {
    format: 'directory',
  },
  // Astro 7 defaults to JSX whitespace rules, which drop the space between
  // adjacent inline elements on separate lines. Keep HTML-aware compression.
  compressHTML: true,
  markdown: {
    // Astro 7 defaults to the Sätteri processor; stay on unified so remark
    // plugins keep working.
    processor: unified({
      // Plain CommonMark won't close `**bold**` when a marker sits between
      // full-width punctuation and a CJK character (e.g. `**標題。**文字`),
      // which left literal asterisks across the zh journal. This applies
      // CJK-friendly emphasis rules.
      remarkPlugins: [remarkCjkFriendly],
    }),
  },
});
