// Configuración de Astro.
// SITE_URL y BASE_PATH los rellena GitHub Actions (actions/configure-pages) al publicar.
// En local se usan los valores por defecto.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { format: 'directory' },
});
