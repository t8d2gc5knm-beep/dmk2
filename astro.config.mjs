import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import partytown from '@astrojs/partytown';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.dmk2.it',
  integrations: [
    icon(),
    sitemap(),
    partytown({ config: { forward: ['dataLayer.push'] } }),
  ],
  vite: { plugins: [tailwindcss()] },
});
