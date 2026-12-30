# CC2 Community – anglický web (Astro Starlight)

Web CC2 Community pro ELEGOO Centauri Carbon 2 (Community Firmware).
Zatím anglicky – překlady přijdou, až bude anglický obsah hotový.
Cílové umístění: **https://www.cc2community.tech/** (nyní test na test.cc2community.tech).

## Struktura

- `astro.config.mjs` – menu, odkazy na komunitu, fonty.
- `src/content/docs/` – obsah v Markdownu:
  - `index.md` – domovská stránka (splash s hero, tři kroky pro nováčky, karty,
    vysvětlení rozdílu Community Firmware vs CC2 Control, odkazy na releases).
  - `what-is-community-firmware.md` – co to je, podpora, která verze.
  - `first-installation.md` – první instalace (4.5 RC R4.26).
  - `updating-firmware.md` – aktualizace firmwaru i panelové updaty CC2 Control.
  - `whats-new-4-5.md` – novinky Community 4.5 RC R4.26 a galerie CC2 Control.
  - `guides.md` – rozcestník návodů podle úkolu.
  - `print-management.md`, `bed-levelling-calibration.md`,
    `canvas-filament-management.md`, `advanced-tools-integrations.md` – návody.
  - `troubleshooting.md`, `faq.md` – když něco nefunguje.
  - `configuration-access.md`, `cc2-assist.md` – pro pokročilé.
- `src/components/Banner.astro` – horní lišta „Prototype“ (před spuštěním na www odebrat).
- `src/styles/custom.css` – vzhled podle www (tmavá navy + tyrkysová), karty, světlý i tmavý režim.
- `public/images/` – screenshoty CC2 Control a obrázky CC2 Assist (z wiki).
- `public/favicon.svg` – ikona.

## Důležité rozdíly (nepletit!)

- **Community Firmware** = kompletní firmware (základ ELEGOO + dotykový displej +
  CC2 Control + SSH), instaluje se z USB přes Offline Update.
  - 4.5 Stable Edition Revision 2 (nejnovější vydání, 30. 12. 2026) – ELEGOO 02.02.00.03 + SSH, obsahuje CC2 Control 1.2.47.
  - 4.5 Stable Edition 1.2.46 (předchozí vydání) – ELEGOO 02.02.00.03 + SSH, obsahuje CC2 Control 1.2.46.
  - starší vydání: 4.5 RC R4.26 (CC2 Control 1.2.37) a 4.4.4 (CC2 Control 1.2.29).
- **CC2 Control** = webové rozhraní (`http://PRINTER-IP:8081`), není to firmware.
  - Nejnovější CC2 Control 1.2.47 je součástí Rev2 Combo. Panel-only updaty (`.cc2update`), kde jsou nabízeny:
    např. 1.2.40 pro 4.5 RC R4.26, 1.2.30 pro 4.4.4 Universal 07 / 07 HU. 1.2.31 byla stažena.
  - CC2 Assist 7.5.0 Rev2 (Windows) pro Rev2 Combo; Clean C2.1 SSH je zvlášť pro classic CC2 a pro CC2L.

## Vývoj a build

Potřebuje Node.js (prototyp byl stavěn s portable Node 26.15.1 LTS).

```powershell
npm install
npm run dev      # vývojový server
npm run build    # statický výstup do dist/ (včetně indexu hledání)
npm run preview  # náhled buildu
```

## Automatické nasazení

- Push do `main` → GitHub Actions (`.github/workflows/deploy.yml`) spustí
  `npm ci` a `npm run build` a výsledek (včetně `version.txt` s SHA commitu)
  uloží do větve `deploy`.
- Server (VPS) si větev `deploy` sám stahuje (kontejner `cc2-docs-deployer`).
  Na GitHubu je jen zdrojový web, žádné přístupy ani interní poznámky k serveru
  (ty zůstávají lokálně ve složce `deploy/`, která není v gitu).

## Před spuštěním na www.cc2community.tech

- Odebrat lištu „Prototype“ (`src/components/Banner.astro` + `components` v configu).
- Odebrat `<meta name="robots" content="noindex, nofollow">` v `astro.config.mjs`.
- Přepnout cílovou složku deployeru a Caddyfile na hlavní doménu (viz `deploy/NAVOD.md`).
