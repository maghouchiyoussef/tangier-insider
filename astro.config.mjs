import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // The six lessons now live on one page.
  redirects: {
    '/learn-darija/greetings': '/learn-darija/#greetings',
    '/learn-darija/saying-no': '/learn-darija/#saying-no',
    '/learn-darija/shopping': '/learn-darija/#shopping',
    '/learn-darija/dirhams': '/learn-darija/#dirhams',
    '/learn-darija/getting-around': '/learn-darija/#getting-around',
    '/learn-darija/cafe': '/learn-darija/#cafe',
  },
  site: 'https://tangierinsider.com',
  integrations: [sitemap()],
  trailingSlash: 'always',
});
