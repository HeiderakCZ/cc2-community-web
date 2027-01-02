---
title: CC2 Community
description: Komunitní firmware, CC2 Control a srozumitelné návody pro ELEGOO Centauri Carbon 2 – co to je, jak to nainstalovat a jak z tiskárny dostat maximum.
template: splash
hero:
  title: Komunitní firmware pro ELEGOO Centauri Carbon 2
  tagline: Otevřený firmware, moderní webové ovládání a srozumitelné návody – společně tvořené komunitou. Jste tu poprvé? Zjistěte, co to je, a pusťte se do první instalace.
  image:
    html: |
      <figure class="cc2-hero-shot">
        <img src="/images/cc2-control/control-dashboard.png" alt="CC2 Control v prohlížeči: dashboard s živou kamerou, stavem tiskárny a rychlými akcemi" width="1920" height="1080" loading="eager">
        <figcaption>CC2 Control – webové rozhraní, které je součástí Community Firmware</figcaption>
      </figure>
  actions:
    - text: Co je Community Firmware?
      link: /cs/what-is-community-firmware/
      icon: open-book
      variant: primary
    - text: První instalace
      link: /cs/first-installation/
      icon: right-arrow
      variant: secondary
    - text: GitHub Releases
      link: https://github.com/Neme77/centauri-carbon-2-community/releases
      icon: external
      variant: minimal
      attrs:
        target: _blank
        rel: noopener
---

## Jste tu poprvé? Začněte ve třech krocích

<div class="cc2-steps">
  <a class="cc2-step" href="/cs/what-is-community-firmware/">
    <span class="cc2-step-num">1</span>
    <strong>Zjistěte, co to je</strong>
    <span class="cc2-step-text">Co Community Firmware přináší, čím se liší od CC2 Control, které tiskárny jsou podporované a kterou verzi zvolit.</span>
    <span class="cc2-step-link">Co je Community Firmware? →</span>
  </a>
  <a class="cc2-step" href="/cs/first-installation/">
    <span class="cc2-step-num">2</span>
    <strong>Stáhněte a ověřte</strong>
    <span class="cc2-step-text">Jeden balíček Combo pro Centauri Carbon 2 a Carbon 2 L (pouze modely Carbon). Ověřte SHA-256 a zkopírujte soubor na USB disk s FAT32.</span>
    <span class="cc2-step-link">První instalace →</span>
  </a>
  <a class="cc2-step" href="/cs/first-installation/#4-instalace-community-firmware">
    <span class="cc2-step-num">3</span>
    <strong>Nainstalujte z USB</strong>
    <span class="cc2-step-text">Na displeji otevřete Nastavení → Zkontrolovat aktualizace → Offline Update a vyberte balíček. Žádný FEL, žádný tovární reset – běžná instalace potřebuje jen USB disk.</span>
    <span class="cc2-step-link">Postup krok za krokem →</span>
  </a>
</div>

## Co chcete udělat?

<div class="cc2-cards">
  <a class="cc2-card" href="/cs/first-installation/">
    <span class="cc2-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
    <strong>Nainstalovat Community Firmware</strong>
    <span class="cc2-card-text">Tiskárna ještě běží na původním firmwaru ELEGOO. Od stažení a ověření kontrolního součtu až po první restart.</span>
    <span class="cc2-card-cta">První instalace →</span>
  </a>
  <a class="cc2-card" href="/cs/updating-firmware/">
    <span class="cc2-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg></span>
    <strong>Aktualizovat firmware nebo CC2 Control</strong>
    <span class="cc2-card-text">Community Firmware už běží a chcete novější verzi – nebo jen aktualizovat webové rozhraní.</span>
    <span class="cc2-card-cta">Aktualizace firmwaru →</span>
  </a>
  <a class="cc2-card" href="/cs/guides/">
    <span class="cc2-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg></span>
    <strong>Něco nastavit nebo vyřešit problém</strong>
    <span class="cc2-card-text">Návody podle úkolu pro tisk, vyrovnání podložky, filament a další – plus odstraňování problémů a FAQ.</span>
    <span class="cc2-card-cta">Přehled návodů →</span>
    <span class="cc2-card-cta">Odstraňování problémů →</span>
  </a>
</div>

## Dvě různé věci: firmware a CC2 Control

<div class="cc2-panels">
  <div class="cc2-panel">
    <span class="cc2-kind">Firmware</span>
    <h3>Community Firmware</h3>
    <p>Kompletní balík pro tiskárnu: základní firmware ELEGOO, komunitní dotykový displej, <strong>CC2 Control</strong> a SSH. Instaluje se z USB disku přes <strong>Offline Update</strong>.</p>
    <ul>
      <li><strong>Nejnovější vydání:</strong> Community 4.5 Stable Edition Revision 2 – obsahuje CC2 Control 1.2.47 na základu ELEGOO 02.02.00.03</li>
    </ul>
    <p class="cc2-panel-links"><a href="/cs/first-installation/">První instalace →</a> <a href="/cs/updating-firmware/">Aktualizace firmwaru →</a></p>
  </div>
  <div class="cc2-panel cc2-panel--ui">
    <span class="cc2-kind cc2-kind--ui">Webové rozhraní</span>
    <h3>CC2 Control</h3>
    <p>Místní webové rozhraní tiskárny, otevřené v libovolném prohlížeči na <code>http://PRINTER-IP:8081</code> – dashboard, kamera, fronta tisku, kalibrace, filament a nastavení.</p>
    <ul>
      <li><strong>Panel-only updaty</strong> mění jen toto webové rozhraní – ne firmware, dotykový displej, firmware Canvasu ani uložené kalibrace.</li>
      <li><strong>Nejnovější CC2 Control:</strong> 1.2.48 – panel update pro Community 4.5 Stable Edition Revision 2</li>
      <li>Kompatibilní panel updaty hlásí zvonek aktualizací v CC2 Control</li>
    </ul>
    <p class="cc2-panel-links"><a href="/cs/updating-firmware/#2-cc2-control-updates">Jak fungují aktualizace CC2 Control →</a> <a href="/cs/whats-new-4-5/">Co je nového v 4.5 →</a></p>
  </div>
</div>

## Nejnovější vydání

- **Community Firmware 4.5 Stable Edition Revision 2** – nejnovější vydání pro modely Carbon; obsahuje **CC2 Control 1.2.47** na základu ELEGOO 02.02.00.03 se SSH. [Vydání na GitHubu ↗](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/V4.5-Stable-Rev2-1.2.47) · [Co je nového](/cs/whats-new-4-5/)
- **CC2 Control 1.2.48** – nejnovější panel update CC2 Control pro Community 4.5 Stable Edition Revision 2. Nainstalujte ho přes zvonek aktualizací v CC2 Control → **Nastavení → Aktualizace** (nebo ručně odpovídajícím souborem `.cc2update`). [Vydání na GitHubu ↗](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2-Control-1.2.48-45SE)

Všechny balíčky, kontrolní součty a poznámky k vydání najdete na [GitHub Releases](https://github.com/Neme77/centauri-carbon-2-community/releases). Před instalací si vždy přečtěte poznámky k vydání a ověřte kompatibilitu. Volitelné doplňky – sada polopůvodního displeje, CC2 Assist 7.5.0 a Clean C2.1 s SSH – jsou popsané na stránce [Aktualizace firmwaru](/cs/updating-firmware/).

## Návody na jednom místě

<div class="cc2-links">
  <a href="/cs/what-is-community-firmware/">Co je Community Firmware?</a>
  <a href="/cs/print-management/">Správa tisku</a>
  <a href="/cs/bed-levelling-calibration/">Vyrovnání a kalibrace podložky</a>
  <a href="/cs/canvas-filament-management/">Canvas a filament</a>
  <a href="/cs/advanced-tools-integrations/">Pokročilé nástroje a integrace</a>
  <a href="/cs/configuration-access/">Konfigurace a přístup</a>
  <a href="/cs/cc2-assist/">CC2 Assist</a>
  <a href="/cs/troubleshooting/">Odstraňování problémů</a>
  <a href="/cs/faq/">FAQ</a>
</div>

## Komunita a podpora

<div class="cc2-community">
  <a class="cc2-community-item" href="https://discord.gg/FGfCaFpm38" target="_blank" rel="noopener"><strong>Discord</strong><span>Zeptejte se a sdílejte své zkušenosti s dalšími majiteli CC2</span></a>
  <a class="cc2-community-item" href="https://github.com/Neme77/centauri-carbon-2-community" target="_blank" rel="noopener"><strong>GitHub repozitář</strong><span>Zdrojový kód, vydání a vývoj projektu</span></a>
  <a class="cc2-community-item" href="https://github.com/Neme77/centauri-carbon-2-community/issues/new/choose" target="_blank" rel="noopener"><strong>Nahlásit problém</strong><span>Hlášení chyb a žádosti o podporu s logy</span></a>
  <a class="cc2-community-item" href="https://www.facebook.com/groups/1658610779139107" target="_blank" rel="noopener"><strong>Facebooková skupina</strong><span>Sdílejte tisky, tipy a novinky</span></a>
</div>

<p class="cc2-footnote">CC2 Community je nezávislý komunitní projekt Neme77 a přispěvatelů pro ELEGOO Centauri Carbon 2. Není nijak spojen se společností ELEGOO. Projekt zůstává otevřený a zdarma – pokud vám pomůže, můžete <a href="https://www.paypal.com/cgi-bin/webscr?cmd=_donations&amp;business=gino.nencioni%40gmail.com&amp;item_name=CC2%20Community%20Firmware&amp;currency_code=EUR" target="_blank" rel="noopener">podpořit správce</a>.</p>
