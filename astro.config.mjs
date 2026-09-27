// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO : remplacer par le vrai nom de domaine une fois choisi.
export default defineConfig({
  site: 'https://www.magda-bien-vieillir.fr',
  integrations: [sitemap()],
});
