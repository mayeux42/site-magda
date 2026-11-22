// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL et BASE_PATH sont fournis par le déploiement d'aperçu (GitHub Pages).
// TODO : remplacer le domaine par défaut par le vrai nom de domaine une fois choisi.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://www.magda-bien-vieillir.fr',
  base: process.env.BASE_PATH ?? '/',
  integrations: [sitemap()],
});
