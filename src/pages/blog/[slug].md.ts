import {
  articleMarkdownPaths,
  articleMarkdownResponse,
} from '../../lib/markdown-route';

export const getStaticPaths = () => articleMarkdownPaths('en');
export const GET = articleMarkdownResponse;
