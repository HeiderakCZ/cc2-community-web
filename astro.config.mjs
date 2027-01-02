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
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        cs: { label: 'Čeština', lang: 'cs' },
        pl: { label: 'Polski', lang: 'pl' },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: github },
        { icon: 'discord', label: 'Discord', href: discord },
        { icon: 'facebook', label: 'Facebook', href: facebook },
      ],
      sidebar: [
        {
          label: 'Start here',
          translations: { cs: 'Začínáme', pl: 'Zacznij tutaj' },
          items: [
            {
              label: 'What is Community Firmware?',
              translations: { cs: 'Co je Community Firmware?', pl: 'Czym jest Community Firmware?' },
              slug: 'what-is-community-firmware',
            },
            {
              label: 'First installation',
              translations: { cs: 'První instalace', pl: 'Pierwsza instalacja' },
              slug: 'first-installation',
            },
            {
              label: 'Updating firmware',
              translations: { cs: 'Aktualizace firmwaru', pl: 'Aktualizacja firmware' },
              slug: 'updating-firmware',
            },
            {
              label: "What's new in 4.5",
              translations: { cs: 'Co je nového v 4.5', pl: 'Co nowego w 4.5' },
              slug: 'whats-new-4-5',
            },
          ],
        },
        {
          label: 'Task guides',
          translations: { cs: 'Návody podle úkolu', pl: 'Poradniki według zadań' },
          items: [
            {
              label: 'All guides',
              translations: { cs: 'Přehled návodů', pl: 'Wszystkie poradniki' },
              slug: 'guides',
            },
            {
              label: 'Print management',
              translations: { cs: 'Správa tisku', pl: 'Zarządzanie drukiem' },
              slug: 'print-management',
            },
            {
              label: 'Bed levelling & calibration',
              translations: { cs: 'Vyrovnání a kalibrace podložky', pl: 'Poziomowanie stołu i kalibracja' },
              slug: 'bed-levelling-calibration',
            },
            {
              label: 'Canvas & filament management',
              translations: { cs: 'Canvas a správa filamentu', pl: 'Canvas i zarządzanie filamentem' },
              slug: 'canvas-filament-management',
            },
          ],
        },
        {
          label: 'When something goes wrong',
          translations: { cs: 'Když něco nefunguje', pl: 'Gdy coś nie działa' },
          items: [
            {
              label: 'Troubleshooting',
              translations: { cs: 'Odstraňování problémů', pl: 'Rozwiązywanie problemów' },
              slug: 'troubleshooting',
            },
            {
              label: 'FAQ',
              translations: { cs: 'Časté otázky (FAQ)', pl: 'Częste pytania (FAQ)' },
              slug: 'faq',
            },
          ],
        },
        {
          label: 'Advanced',
          translations: { cs: 'Pro pokročilé', pl: 'Dla zaawansowanych' },
          items: [
            {
              label: 'Configuration & access',
              translations: { cs: 'Konfigurace a přístup', pl: 'Konfiguracja i dostęp' },
              slug: 'configuration-access',
            },
            {
              label: 'Advanced tools & integrations',
              translations: { cs: 'Pokročilé nástroje a integrace', pl: 'Zaawansowane narzędzia i integracje' },
              slug: 'advanced-tools-integrations',
            },
            {
              label: 'CC2 Assist',
              translations: { cs: 'CC2 Assist', pl: 'CC2 Assist' },
              slug: 'cc2-assist',
            },
          ],
        },
      ],
      customCss: ['./src/styles/custom.css'],
      head: [
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true } },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap',
          },
        },
        {
          tag: 'script',
          attrs: { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-YXXDLMXSB1' },
        },
        {
          tag: 'script',
          content:
            "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-YXXDLMXSB1');",
        },
      ],
    }),
  ],
});
