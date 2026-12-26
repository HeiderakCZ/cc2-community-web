# CC2 Community – prototyp dokumentace ve Starlightu

Prototyp dokumentace v **Astro Starlight 0.43** (Astro 7.5). Zatím jen
anglicky – nejdřív doděláme pořádně anglický obsah, překlady přijdou potom.
Nejde o ostrý web – slouží k posouzení vzhledu a struktury.

## Co je uvnitř

- `astro.config.mjs` – menu, odkazy na komunitu, fonty.
- `src/content/docs/` – anglický obsah v Markdownu: úvod + 8 stránek
  (převedená je zatím jen „First installation“).
- `src/components/Banner.astro` – horní lišta „Prototype“.
- `src/styles/custom.css` – vzhled podle www (tmavá navy + tyrkysová), karty, světlý i tmavý režim.
- `shots/` – screenshoty a `shot*.py` (Playwright), výsledky kontrol.
- `public/favicon.svg` – ikona.

## Jazyky

- Web je teď **jen anglicky** (jeden jazyk na kořeni `/`).
- Až bude anglický obsah hotový, přidá se jazyk ve Starlightu jednoduše:
  `locales` v `astro.config.mjs`, složka `src/content/docs/<lang>/` se stejnými
  názvy souborů a `translations` u položek menu. Chybějící překlad se zobrazí
  anglicky s upozorněním (fallback na výchozí jazyk).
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
- Ostatní stránky kromě úvodu a První instalace jsou zatím placeholder z anglické wiki.
