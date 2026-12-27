import { defineConfig } from 'astro/config';

// This repository is deployed as a GitHub Pages project site, not the
// hertz-language.github.io organization root.
export default defineConfig({
  site: 'https://hertz-language.github.io',
  base: '/hertz-website',
  trailingSlash: 'always',
});
