# CC2 Community – web dokumentace (Astro Starlight)

Produkční web CC2 Community pro ELEGOO Centauri Carbon 2 (Community Firmware).
Běží na **https://www.cc2community.tech/** (a `cc2community.tech`).
Anglicky (výchozí) + čeština (`/cs/`) a polština (`/pl/`).

## Struktura

- `astro.config.mjs` – menu (s překlady), jazyky, odkazy na komunitu, fonty.
- `src/content/docs/` – obsah v Markdownu:
  - `index.md` – domovská stránka (splash s hero, tři kroky pro nováčky, karty,
    vysvětlení rozdílu Community Firmware vs CC2 Control, odkazy na releases).
  - `what-is-community-firmware.md` – co to je, podpora, která verze.
  - `first-installation.md` – první instalace (4.5 Stable Edition Revision 2 + update CC2 Control 1.2.48).
  - `updating-firmware.md` – aktualizace firmwaru, panel update CC2 Control 1.2.48, doplňky.
  - `whats-new-4-5.md` – novinky CC2 Control 1.2.48, Revision 2, Stable Edition + galerie CC2 Control.
  - `guides.md` – rozcestník návodů podle úkolu.
  - `print-management.md`, `bed-levelling-calibration.md`,
    `canvas-filament-management.md`, `advanced-tools-integrations.md` – návody.
  - `troubleshooting.md`, `faq.md` – když něco nefunguje.
  - `configuration-access.md`, `cc2-assist.md` – pro pokročilé (včetně výchozího SSH přihlášení).
  - `cs/index.md`, `cs/first-installation.md` – česká verze úvodu a První instalace.
  - `pl/index.md`, `pl/first-installation.md` – polská verze úvodu a Pierwsza instalacja.
- `src/styles/custom.css` – vzhled podle www (tmavá navy + tyrkysová), karty, světlý i tmavý režim.
- `public/images/` – screenshoty CC2 Control a obrázky CC2 Assist.
- `public/favicon.svg`, `public/robots.txt` – ikona a povolení indexace (+ odkaz na sitemapu).

## Jazyky

- Výchozí jazyk (kořen `/`) je angličtina (`locales.root` s `lang: 'en'`).
- **Čeština** (`/cs/`) a **polština** (`/pl/`): `locales.cs` / `locales.pl` v `astro.config.mjs`
  a složky `src/content/docs/cs/`, `src/content/docs/pl/`.
  - V každém jazyce jsou přeložené 2 stránky: `index.md` (domovská) a `first-installation.md`
    (První instalace / Pierwsza instalacja).
  - Ostatní stránky (`/cs/<slug>/`, `/pl/<slug>/`) Starlight vygeneruje **fallbackem z angličtiny**
    (obsah anglicky, nad ním upozornění v daném jazyce).
  - Popisky sidebaru jsou lokalizované v `astro.config.mjs` (`translations`).
- Překlad další stránky = založit `src/content/docs/<lang>/<stejný-slug>.md`; přidání dalšího jazyka =
  řádek v `locales` + složka + `translations` v sidebaru.
- Hledání (Pagefind) je součástí buildu, indexuje se automaticky.

## Důležité rozdíly (nepletit!)

- **Community Firmware** = kompletní firmware (základ ELEGOO + dotykový displej +
  CC2 Control + SSH), instaluje se z USB přes Offline Update.
  - **Community 4.5 Stable Edition Revision 2** (jediná uváděná firmware verze) –
    ELEGOO 02.02.00.03 + SSH, obsahuje **CC2 Control 1.2.47**.
- **CC2 Control** = webové rozhraní (`http://PRINTER-IP:8081`), není to firmware.
  - **CC2 Control 1.2.48** = nejnovější panel-only update pro Revision 2 (instalace přes
    zvonek / Nastavení → Aktualizace, nebo ručně `.cc2update`). Rev2 Combo obsahuje 1.2.47.
  - CC2 Assist 7.5.0 (Windows, uznává 1.2.47 a 1.2.48); Clean C2.1 SSH zvlášť pro classic CC2 a pro CC2L.

Pravidlo pro web: uvádět vždy jen aktuální stable verze (**Community 4.5 Stable Edition Revision 2**
a **CC2 Control 1.2.48**), žádné předchozí verze ani stažená vydání. 1.2.47 je zmíněná jen jako
součást Rev2 Combo a výchozí verze pro panel update.

## Vývoj a build

Potřebuje Node.js (stavěno s portable Node 26.15.1 LTS).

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
- Když GitHub Actions zůstanou viset ve frontě, lze build publikovat ručně:
  pushnout `dist/` (s `version.txt` = SHA commitu) do větve `deploy` a nahrát `dist/` na VPS.

## Produkční nasazení (VPS)

- Ostrý web je v `/opt/cc2community/proxy/site` (= `/srv` v Caddy) pro `www.cc2community.tech`
  (kanonická adresa); `cc2community.tech` na něj 301 přesměrovává (zachovává cestu);
  deployer `cc2-docs-deployer` mountuje tento produkční webroot.
- `docs.cc2community.tech` (původní wiki) a `test.cc2community.tech` → 301 na
  `https://www.cc2community.tech/`; wiki kontejner je zastavený (data ponechána).
- Lišta „Prototype“ ani `noindex` už na webu nejsou; `public/robots.txt` indexaci povoluje.
- Google Analytics 4 (vlastnost „CC2 COMMUNITY WIKI“, měření `G-YXXDLMXSB1`) je vložené v `astro.config.mjs` (`head`).
- Interní poznámky a příkazy k serveru: `deploy/NAVOD.md` (lokálně, mimo git).
