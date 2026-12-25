import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import * as bedrijf from './src/data/bedrijf.ts';
import { diensten } from './src/data/diensten.ts';
import { projecten } from './src/data/projecten.ts';
import { controleerPublicatie } from './src/data/controle.ts';

controleerPublicatie(bedrijf.concept, { ...bedrijf, diensten, projecten });

export default defineConfig({
  // De minifier voegt animation-timeline samen met animation. Browsers kennen die notatie niet en slaan de regel over.
  vite: { build: { cssMinify: false } },
  site: bedrijf.bedrijf.website.waarde,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
});
