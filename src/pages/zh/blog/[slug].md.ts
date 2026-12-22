import {
  articleMarkdownPaths,
  articleMarkdownResponse,
} from '../../../lib/markdown-route';

export const getStaticPaths = () => articleMarkdownPaths('zh');
export const GET = articleMarkdownResponse;
