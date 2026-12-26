// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const github = 'https://github.com/Neme77/centauri-carbon-2-community';
const discord = 'https://discord.gg/FGfCaFpm38';
const facebook = 'https://www.facebook.com/groups/1658610779139107';

export default defineConfig({
  site: 'https://www.cc2community.tech/',
  integrations: [
    starlight({
      title: 'CC2 Community',
      description:
        'Community firmware, CC2 Control and guides for the ELEGOO Centauri Carbon 2 – install, update, set up and troubleshoot.',
      social: [
        { icon: 'github', label: 'GitHub', href: github },
        { icon: 'discord', label: 'Discord', href: discord },
        { icon: 'facebook', label: 'Facebook', href: facebook },
      ],
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'What is Community Firmware?', slug: 'what-is-community-firmware' },
            { label: 'First installation', slug: 'first-installation' },
            { label: 'Updating firmware', slug: 'updating-firmware' },
            { label: "What's new in 4.5", slug: 'whats-new-4-5' },
          ],
        },
        {
          label: 'Task guides',
          items: [
            { label: 'All guides', slug: 'guides' },
            { label: 'Print management', slug: 'print-management' },
            { label: 'Bed levelling & calibration', slug: 'bed-levelling-calibration' },
            { label: 'Canvas & filament management', slug: 'canvas-filament-management' },
          ],
        },
        {
          label: 'When something goes wrong',
          items: [
            { label: 'Troubleshooting', slug: 'troubleshooting' },
            { label: 'FAQ', slug: 'faq' },
          ],
        },
        {
          label: 'Advanced',
          items: [
            { label: 'Configuration & access', slug: 'configuration-access' },
            { label: 'Advanced tools & integrations', slug: 'advanced-tools-integrations' },
            { label: 'CC2 Assist', slug: 'cc2-assist' },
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
