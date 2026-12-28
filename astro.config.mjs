import { defineConfig } from 'astro/config';

// This repository is published at the custom-domain root.
export default defineConfig({
  site: 'https://hertz.strix.website',
  base: '/',
  trailingSlash: 'always',
});
