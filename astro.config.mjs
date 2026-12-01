import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/site.config.js';

// https://astro.build/config
export default defineConfig({
  // 正式上線後記得去 src/site.config.js 把 url 改成你的網域
  site: site.url,
  integrations: [sitemap()],
});
