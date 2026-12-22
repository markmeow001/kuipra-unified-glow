import type { APIContext } from 'astro';
import { CATEGORIES } from '../data/categories';
import { getPosts, postPath, postSlug, type Post } from './blog';
import { articleToMarkdown, markdownPath } from './markdown';

interface Props {
  post: Post;
  translation?: Post;
}

/** One .md file per published article; future-dated posts are left out. */
export async function articleMarkdownPaths(lang: 'en' | 'zh') {
  const [posts, others] = await Promise.all([
    getPosts(lang),
    getPosts(lang === 'en' ? 'zh' : 'en'),
  ]);
  return posts.map((post) => ({
    params: { slug: postSlug(post) },
    props: {
      post,
      translation: others.find(
        ({ data }) => data.translationKey === post.data.translationKey,
      ),
    } satisfies Props,
  }));
}

export function articleMarkdownResponse({ props, site }: APIContext<Props>): Response {
  if (!site) throw new Error('astro.config: `site` is required for .md articles');
  const { post, translation } = props;
  const { data } = post;
  const markdown = articleToMarkdown(
    {
      ...data,
      url: site.origin + postPath(post),
      category: CATEGORIES[data.category][data.lang],
      body: post.body ?? '',
      translationUrl:
        translation && site.origin + markdownPath(postPath(translation)),
    },
    site.origin,
  );
  return new Response(markdown, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
