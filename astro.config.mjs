// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  i18n: {
    locales: ["es", "en"],
    defaultLocale: "es",
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [
      tailwindcss(),
      {
        name: 'private-resumes',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const path = decodeURIComponent((req.url ?? '').split('?')[0]);
            if (/[/\\]src[/\\]CV[^/]*\.pdf$/i.test(path)) {
              res.statusCode = 404;
              res.end();
              return;
            }
            next();
          });
        },
      },
    ]
  },

  integrations: [react()]
});