import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkCustomHeadingId from 'remark-custom-heading-id';
import rehypeSemitic from './src/lib/rehype-semitic.mjs';
import rehypeArticleLinks from './src/lib/rehype-article-links.mjs';

export default defineConfig({
  site: 'https://midrash.academy',
  base: '/',
  output: 'static',
  // Only the per-language pages: the addresses without a language are redirects
  integrations: [sitemap({ filter: page => /\/(fr|en|zh|es|hi)\//.test(page) })],
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  markdown: {
    remarkPlugins: [remarkCustomHeadingId],
    rehypePlugins: [rehypeSemitic, rehypeArticleLinks],
  },
});
