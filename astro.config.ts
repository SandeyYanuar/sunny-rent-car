import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { usaha } from './src/data/usaha';

export default defineConfig({
  site: usaha.situs,
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
