import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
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
  markdown: {
    // Plain CommonMark won't close `**bold**` when a marker sits between
    // full-width punctuation and a CJK character (e.g. `**標題。**文字`), which
    // left literal asterisks across the zh journal. This applies CJK-friendly
    // emphasis rules.
    remarkPlugins: [remarkCjkFriendly],
  },
});
