import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import { LEGACY_SLUG_REDIRECTS } from './src/data/navigation';

const isGhPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  site: 'https://zeni-fr.github.io',
  base: isGhPages ? '/guide-star-citizen' : '/',
  redirects: LEGACY_SLUG_REDIRECTS,
  integrations: [mdx()],
  vite: {
    plugins: [
      tailwindcss(),
      {
        name: 'clear-legacy-test-da-redirect',
        configurePreviewServer(server) {
          server.middlewares.use((req, res, next) => {
            const p = (req.url || '/').split('?')[0];
            if (p === '/test-da' || p === '/test-da/') {
              res.writeHead(302, {
                'Clear-Site-Data': '"cache"',
                'Cache-Control': 'no-store',
                Location: '/',
              });
              res.end();
              return;
            }
            next();
          });
        },
      },
    ],
  },
});
