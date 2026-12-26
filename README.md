# CC2 Community – prototyp dokumentace ve Starlightu

Druhý prototyp, tentokrát s **Astro Starlight 0.43** (Astro 7.5), který umí
vícejazyčnost nativně. Nejde o ostrý web – slouží k posouzení vzhledu,
struktury a chování překladů.

## Co je uvnitř

- `astro.config.mjs` – jazyky, menu (se překlady položek), odkazy na komunitu, fonty.
- `src/content/docs/` – obsah v Markdownu:
  - **kořen = angličtina** (`/`): 9 stránek (úvod + 8), převedená „First installation“.
  - `cs/` – 2 přeložené stránky (úvod + „První instalace“), zbytek padá na angličtinu.
  - `de/` – 1 přeložená stránka (úvod), zbytek padá na angličtinu.
  - `pl/`, `es/`, `pt-BR/` – zatím bez souborů, vše se zobrazí anglicky (fallback).
- `src/styles/custom.css` – vzhled podle www (tmavá navy + tyrkysová), karty, světlý i tmavý režim.
- `shots/` – screenshoty a `shoot.py` (Playwright), `info.json` s výsledky kontrol.
- `public/favicon.svg` – ikona.

## Jak funguje vícejazyčnost

- Jazyk = složka se **stejným názvem souboru** ve všech jazycích, např.
  `first-installation.md` a `cs/first-installation.md`.
- Chybí překlad? Starlight automaticky zobrazí výchozí jazyk (angličtinu)
  a nad obsahem vypíše upozornění v daném jazyce.
- Přepínač jazyků a UI popisky (hledání, obsah, menu) jsou vestavěné
  (čeština, němčina, polština, španělština, portugalština).
- Přidání dalšího jazyka = řádek v `locales` + složka v `src/content/docs/`.
- Hledání (Pagefind) je součástí buildu, indexuje se automaticky.

## Spuštění

Potřebuje Node.js (prototyp byl stavěn s portable Node 26.15.1 LTS).

```powershell
npm install
npm run dev      # vývojový server
npm run build    # statický výstup do dist/ (včetně indexu hledání)
npm run preview  # náhled buildu
```

Statický `dist/` lze hotový nahrát na GitHub Pages, Cloudflare Pages nebo
jakýkoli hosting; build může běžet i v GitHub Actions bez lokálního Node.

## Zveřejnění

Web se staví v GitHub Actions při pushi do `main` a výsledek se ukládá do
větve `deploy`; VPS si ho odtud stahuje sám.

Interní poznámky k serveru (IP, cesty, Caddyfile) nejsou součástí
repozitáře – zůstávají jen lokálně ve složce `deploy/`.

## Automatické nasazení

- Push do `main` → GitHub Actions (`.github/workflows/deploy.yml`) spustí
  `npm ci` a `npm run build` a výsledek (včetně `version.txt` s SHA commitu)
  uloží do větve `deploy`.
- Server (VPS) si větev `deploy` sám stahuje; podle `version.txt` pozná, kdy
  se web změnil. Na GitHubu je jen zdrojový web, žádné přístupy ani interní
  poznámky k serveru.

## Co je jen ukázkové

- Verze v textu návodů (4.5 RC R4.26, CC2 Control 1.2.37) jsou ručně opsané –
  na aktuální vydání se odkazuje přímo na GitHubu.
- „asi 15 minut“ a texty placeholderů (`Prototype`).
- Němčina, polština, španělština a portugalština nejsou přeložené (jen fallback).
