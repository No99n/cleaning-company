import { defineConfig } from 'vite';

export default defineConfig({
  // Относительные пути позволяют разместить dist/ в подпапке хостинга.
  base: './',
  server: {
    host: '0.0.0.0',
  },
});
