import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://www.metrothesalon.net',
  integrations: [react()],
  prefetch: true,
  compressHTML: true,
});
