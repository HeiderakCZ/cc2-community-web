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
      description:
        'Návody k Community firmwaru pro ELEGOO Centauri Carbon 2 / Guides for the CC2 Community Firmware',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        cs: { label: 'Čeština', lang: 'cs' },
        de: { label: 'Deutsch', lang: 'de' },
        pl: { label: 'Polski', lang: 'pl' },
        es: { label: 'Español', lang: 'es' },
        'pt-BR': { label: 'Português (BR)', lang: 'pt-BR' },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: github },
        { icon: 'discord', label: 'Discord', href: discord },
        { icon: 'facebook', label: 'Facebook', href: facebook },
      ],
      sidebar: [
        {
          label: 'Start here',
          translations: {
            cs: 'Začínáme',
            de: 'Erste Schritte',
            pl: 'Zacznij tutaj',
            es: 'Empieza aquí',
            'pt-BR': 'Comece aqui',
          },
          items: [
            {
              label: 'First installation',
              translations: {
                cs: 'První instalace',
                de: 'Erste Installation',
                pl: 'Pierwsza instalacja',
                es: 'Primera instalación',
                'pt-BR': 'Primeira instalação',
              },
              slug: 'first-installation',
            },
            {
              label: 'Updating firmware',
              translations: {
                cs: 'Aktualizace firmwaru',
                de: 'Firmware aktualisieren',
                pl: 'Aktualizacja firmware',
                es: 'Actualizar el firmware',
                'pt-BR': 'Atualizar o firmware',
              },
              slug: 'updating-firmware',
            },
          ],
        },
        {
          label: 'Task guides',
          translations: {
            cs: 'Návody podle úkolu',
            de: 'Anleitungen nach Aufgabe',
            pl: 'Poradniki według zadań',
            es: 'Guías por tarea',
            'pt-BR': 'Tutoriais por tarefa',
          },
          items: [
            {
              label: 'All guides',
              translations: {
                cs: 'Přehled návodů',
                de: 'Alle Anleitungen',
                pl: 'Wszystkie poradniki',
                es: 'Todas las guías',
                'pt-BR': 'Todos os tutoriais',
              },
              slug: 'guides',
            },
          ],
        },
        {
          label: 'When something goes wrong',
          translations: {
            cs: 'Když něco nefunguje',
            de: 'Wenn etwas nicht funktioniert',
            pl: 'Gdy coś nie działa',
            es: 'Cuando algo no funciona',
            'pt-BR': 'Quando algo não funciona',
          },
          items: [
            {
              label: 'Symptom → fix',
              translations: {
                cs: 'Příznak → řešení',
                de: 'Symptom → Lösung',
                pl: 'Objaw → rozwiązanie',
                es: 'Síntoma → solución',
                'pt-BR': 'Sintoma → solução',
              },
              slug: 'troubleshooting',
            },
            {
              label: 'FAQ',
              translations: {
                cs: 'Časté otázky (FAQ)',
                de: 'Häufige Fragen (FAQ)',
                pl: 'Częste pytania (FAQ)',
                es: 'Preguntas frecuentes (FAQ)',
                'pt-BR': 'Perguntas frequentes (FAQ)',
              },
              slug: 'faq',
            },
          ],
        },
        {
          label: 'Advanced',
          translations: {
            cs: 'Pro pokročilé',
            de: 'Für Fortgeschrittene',
            pl: 'Dla zaawansowanych',
            es: 'Para avanzados',
            'pt-BR': 'Para avançados',
          },
          items: [
            {
              label: 'Configuration & access',
              translations: {
                cs: 'Konfigurace a přístup',
                de: 'Konfiguration & Zugriff',
                pl: 'Konfiguracja i dostęp',
                es: 'Configuración y acceso',
                'pt-BR': 'Configuração e acesso',
              },
              slug: 'configuration-access',
            },
            {
              label: 'CC2 Assist',
              translations: {
                cs: 'CC2 Assist',
                de: 'CC2 Assist',
                pl: 'CC2 Assist',
                es: 'CC2 Assist',
                'pt-BR': 'CC2 Assist',
              },
              slug: 'cc2-assist',
            },
            {
              label: "What's new in 4.5",
              translations: {
                cs: 'Co je nového v 4.5',
                de: 'Neu in 4.5',
                pl: 'Co nowego w 4.5',
                es: 'Novedades de la 4.5',
                'pt-BR': 'Novidades da 4.5',
              },
              slug: 'whats-new-4-5',
            },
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
