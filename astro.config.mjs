import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkCustomHeadingId from 'remark-custom-heading-id';
import rehypeSemitic from './src/lib/rehype-semitic.mjs';

export default defineConfig({
  site: 'https://aleph-beth.github.io',
  base: '/',
  output: 'static',
  integrations: [sitemap()],
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  markdown: {
    remarkPlugins: [remarkCustomHeadingId],
    rehypePlugins: [rehypeSemitic],
  },
});
