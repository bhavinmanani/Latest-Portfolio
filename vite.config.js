// Vite settings. The site has three HTML pages, so Vite needs to know about each one;
// otherwise only index.html would be built.
import { defineConfig } from 'vite';
import { resolve } from 'node:path';

const root = import.meta.dirname;

export default defineConfig({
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
