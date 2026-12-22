import type { APIContext } from 'astro';
import { CATEGORIES } from '../data/categories';
import { INDUSTRIES } from '../data/industries';
import { SERVICES } from '../data/services';
import { getPosts, postPath, type Post } from '../lib/blog';
import { buildLlmsTxt } from '../lib/llms';

const toArticle = (post: Post) => ({
  title: post.data.title,
  path: postPath(post),
  category: post.data.category,
});

export async function GET({ site }: APIContext): Promise<Response> {
  if (!site) throw new Error('astro.config: `site` is required for llms.txt');
  const [en, zh] = await Promise.all([getPosts('en'), getPosts('zh')]);
  const text = buildLlmsTxt({
    site: site.origin,
    services: SERVICES,
    industries: INDUSTRIES,
    categories: CATEGORIES,
    posts: { en: en.map(toArticle), zh: zh.map(toArticle) },
  });
  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
