import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/site.config.ts';

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  integrations: [sitemap({ customPages: ['portfolio', 'caelora', 'vdoedits', 'stockmarketlab', 'agentflow', 'reverseit', 'content-studio', 'ideainspector'].map((n) => new URL(`/projects/${n}/`, site.url).href) })],
  // Keep CSS and scripts in separate files so the strict security headers allow them.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
});
