import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

const isGhPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  site: isGhPages ? 'https://zeni-fr.github.io' : undefined,
  base: isGhPages ? '/guide-star-citizen' : '/',
  integrations: [mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
});
