import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://capes.lepixelai.fr',
  output: 'static',
  build: {
    assets: '_astro',
  },
});
