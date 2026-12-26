// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const github = 'https://github.com/Neme77/centauri-carbon-2-community';
const discord = 'https://discord.gg/FGfCaFpm38';
const facebook = 'https://www.facebook.com/groups/1658610779139107';

export default defineConfig({
  site: 'https://docs.cc2community.tech/',
  integrations: [
    starlight({
      title: 'CC2 Community',
      description: 'Guides for the CC2 Community Firmware for the ELEGOO Centauri Carbon 2',
      social: [
        { icon: 'github', label: 'GitHub', href: github },
        { icon: 'discord', label: 'Discord', href: discord },
        { icon: 'facebook', label: 'Facebook', href: facebook },
      ],
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'First installation', slug: 'first-installation' },
            { label: 'Updating firmware', slug: 'updating-firmware' },
          ],
        },
        {
          label: 'Task guides',
          items: [{ label: 'All guides', slug: 'guides' }],
        },
        {
          label: 'When something goes wrong',
          items: [
            { label: 'Symptom → fix', slug: 'troubleshooting' },
            { label: 'FAQ', slug: 'faq' },
          ],
        },
        {
          label: 'Advanced',
          items: [
            { label: 'Configuration & access', slug: 'configuration-access' },
            { label: 'CC2 Assist', slug: 'cc2-assist' },
            { label: "What's new in 4.5", slug: 'whats-new-4-5' },
          ],
        },
      ],
      customCss: ['./src/styles/custom.css'],
      components: {
        Banner: './src/components/Banner.astro',
      },
      head: [
        { tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' } },
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true } },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap',
          },
        },
      ],
    }),
  ],
});
