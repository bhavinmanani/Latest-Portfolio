// Vite settings. The site has three HTML pages, so Vite needs to know about each one;
// otherwise only index.html would be built.
import { defineConfig } from 'vite';
import { resolve } from 'node:path';

const root = import.meta.dirname;

export default defineConfig({
  // The site is published at https://bhavinmanani.github.io/Latest-Portfolio/,
  // so every URL needs this prefix. Vite adds it to scripts, styles and images;
  // plain links in the HTML use the %BASE_URL% placeholder, which Vite fills in.
  base: '/Latest-Portfolio/',
  build: {
    rolldownOptions: {
      input: {
        en: resolve(root, 'index.html'),
        de: resolve(root, 'de/index.html'),
        notFound: resolve(root, '404.html'),
      },
    },
  },
});
