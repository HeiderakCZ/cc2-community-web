---
title: CC2 Community
description: Firmware społeczności, CC2 Control i przejrzyste poradniki dla ELEGOO Centauri Carbon 2 – co to jest, jak to zainstalować i jak najlepiej wykorzystać drukarkę.
template: splash
hero:
  title: Firmware społeczności dla ELEGOO Centauri Carbon 2
  tagline: Otwarty firmware, nowoczesne sterowanie w przeglądarce i przejrzyste poradniki – tworzone wspólnie przez społeczność. Pierwszy raz tutaj? Sprawdź, co to jest, a potem przejdź do pierwszej instalacji.
  image:
    html: |
      <figure class="cc2-hero-shot">
        <img src="/images/cc2-control/control-dashboard.png" alt="CC2 Control w przeglądarce: panel z podglądem kamery, statusem drukarki i szybkimi działaniami" width="1920" height="1080" loading="eager">
        <figcaption>CC2 Control – interfejs sieciowy wchodzący w skład Community Firmware</figcaption>
      </figure>
  actions:
    - text: Czym jest Community Firmware?
      link: /pl/what-is-community-firmware/
      icon: open-book
      variant: primary
    - text: Pierwsza instalacja
      link: /pl/first-installation/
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

## Pierwszy raz tutaj? Zacznij w trzech krokach

<div class="cc2-steps">
  <a class="cc2-step" href="/pl/what-is-community-firmware/">
    <span class="cc2-step-num">1</span>
    <strong>Dowiedz się, co to jest</strong>
    <span class="cc2-step-text">Co daje Community Firmware, czym różni się od CC2 Control, które drukarki są obsługiwane i którą wersję wybrać.</span>
    <span class="cc2-step-link">Czym jest Community Firmware? →</span>
  </a>
  <a class="cc2-step" href="/pl/first-installation/">
    <span class="cc2-step-num">2</span>
    <strong>Pobierz i zweryfikuj</strong>
    <span class="cc2-step-text">Jeden pakiet Combo dla Centauri Carbon 2 i Carbon 2 L (tylko modele Carbon). Sprawdź SHA-256 i skopiuj plik na dysk USB z systemem FAT32.</span>
    <span class="cc2-step-link">Pierwsza instalacja →</span>
  </a>
  <a class="cc2-step" href="/pl/first-installation/#4-instalacja-community-firmware">
    <span class="cc2-step-num">3</span>
    <strong>Zainstaluj z USB</strong>
    <span class="cc2-step-text">Na ekranie drukarki otwórz Settings → Check for updates → Offline Update i wybierz pakiet. Bez FEL, bez przywracania ustawień fabrycznych – zwykła instalacja wymaga tylko dysku USB.</span>
    <span class="cc2-step-link">Procedura krok po kroku →</span>
  </a>
</div>

## Co chcesz zrobić?

<div class="cc2-cards">
  <a class="cc2-card" href="/pl/first-installation/">
    <span class="cc2-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
    <strong>Zainstalować Community Firmware</strong>
    <span class="cc2-card-text">Drukarka nadal działa na oryginalnym firmware ELEGOO. Od pobrania i weryfikacji sumy kontrolnej po pierwszy restart.</span>
    <span class="cc2-card-cta">Pierwsza instalacja →</span>
  </a>
  <a class="cc2-card" href="/pl/updating-firmware/">
    <span class="cc2-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg></span>
    <strong>Zaktualizować firmware lub CC2 Control</strong>
    <span class="cc2-card-text">Community Firmware już działa i chcesz nowszą wersję – albo zaktualizować tylko interfejs sieciowy.</span>
    <span class="cc2-card-cta">Aktualizacja firmware →</span>
  </a>
  <a class="cc2-card" href="/pl/guides/">
    <span class="cc2-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg></span>
    <strong>Coś skonfigurować lub rozwiązać problem</strong>
    <span class="cc2-card-text">Poradniki według zadań: druk, poziomowanie stołu, filament i więcej – plus rozwiązywanie problemów i FAQ.</span>
    <span class="cc2-card-cta">Wszystkie poradniki →</span>
    <span class="cc2-card-cta">Rozwiązywanie problemów →</span>
  </a>
</div>

## Dwie różne rzeczy: firmware i CC2 Control

<div class="cc2-panels">
  <div class="cc2-panel">
    <span class="cc2-kind">Firmware</span>
    <h3>Community Firmware</h3>
    <p>Kompletny pakiet dla drukarki: bazowy firmware ELEGOO, ekran dotykowy społeczności, <strong>CC2 Control</strong> i SSH. Instaluje się z dysku USB przez <strong>Offline Update</strong>.</p>
    <ul>
      <li><strong>Najnowsze wydanie:</strong> Community 4.5 Stable Edition Revision 2 – zawiera CC2 Control 1.2.47 na bazie ELEGOO 02.02.00.03</li>
    </ul>
    <p class="cc2-panel-links"><a href="/pl/first-installation/">Pierwsza instalacja →</a> <a href="/pl/updating-firmware/">Aktualizacja firmware →</a></p>
  </div>
  <div class="cc2-panel cc2-panel--ui">
    <span class="cc2-kind cc2-kind--ui">Interfejs sieciowy</span>
    <h3>CC2 Control</h3>
    <p>Lokalny interfejs sieciowy drukarki, otwierany w dowolnej przeglądarce pod adresem <code>http://PRINTER-IP:8081</code> – panel, kamera, kolejka druku, kalibracja, filament i ustawienia.</p>
    <ul>
      <li><strong>Aktualizacje panelu (panel-only)</strong> zmieniają tylko ten interfejs sieciowy – nie firmware, ekran dotykowy, firmware Canvas ani zapisane kalibracje.</li>
      <li><strong>Najnowszy CC2 Control:</strong> 1.2.48 – aktualizacja panelu dla Community 4.5 Stable Edition Revision 2</li>
      <li>Zgodne aktualizacje panelu są ogłaszane przez dzwonek aktualizacji w CC2 Control</li>
    </ul>
    <p class="cc2-panel-links"><a href="/pl/updating-firmware/#2-cc2-control-updates">Jak działają aktualizacje CC2 Control →</a> <a href="/pl/whats-new-4-5/">Co nowego w 4.5 →</a></p>
  </div>
</div>

## Najnowsze wydania

- **Community Firmware 4.5 Stable Edition Revision 2** – najnowsze wydanie dla modeli Carbon; zawiera **CC2 Control 1.2.47** na bazie ELEGOO 02.02.00.03 z SSH. [Wydanie na GitHubie ↗](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/V4.5-Stable-Rev2-1.2.47) · [Co nowego](/pl/whats-new-4-5/)
- **CC2 Control 1.2.48** – najnowsza aktualizacja panelu CC2 Control dla Community 4.5 Stable Edition Revision 2. Zainstaluj ją przez dzwonek aktualizacji w CC2 Control → **Ustawienia → Aktualizacje** (lub ręcznie odpowiednim plikiem `.cc2update`). [Wydanie na GitHubie ↗](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2-Control-1.2.48-45SE)

Wszystkie pakiety, sumy kontrolne i informacje o wydaniach znajdziesz na [GitHub Releases](https://github.com/Neme77/centauri-carbon-2-community/releases). Przed instalacją zawsze przeczytaj informacje o wydaniu i sprawdź zgodność. Opcjonalne dodatki – zestaw półoryginalnego wyświetlacza, CC2 Assist 7.5.0 i Clean C2.1 z SSH – opisuje strona [Aktualizacja firmware](/pl/updating-firmware/).

## Poradniki w jednym miejscu

<div class="cc2-links">
  <a href="/pl/what-is-community-firmware/">Czym jest Community Firmware?</a>
  <a href="/pl/print-management/">Zarządzanie drukiem</a>
  <a href="/pl/bed-levelling-calibration/">Poziomowanie stołu i kalibracja</a>
  <a href="/pl/canvas-filament-management/">Canvas i filament</a>
  <a href="/pl/advanced-tools-integrations/">Zaawansowane narzędzia i integracje</a>
  <a href="/pl/configuration-access/">Konfiguracja i dostęp</a>
  <a href="/pl/cc2-assist/">CC2 Assist</a>
  <a href="/pl/troubleshooting/">Rozwiązywanie problemów</a>
  <a href="/pl/faq/">FAQ</a>
</div>

## Społeczność i wsparcie

<div class="cc2-community">
  <a class="cc2-community-item" href="https://discord.gg/FGfCaFpm38" target="_blank" rel="noopener"><strong>Discord</strong><span>Zadawaj pytania i dziel się doświadczeniami z innymi użytkownikami CC2</span></a>
  <a class="cc2-community-item" href="https://github.com/Neme77/centauri-carbon-2-community" target="_blank" rel="noopener"><strong>Repozytorium GitHub</strong><span>Kod źródłowy, wydania i rozwój projektu</span></a>
  <a class="cc2-community-item" href="https://github.com/Neme77/centauri-carbon-2-community/issues/new/choose" target="_blank" rel="noopener"><strong>Zgłoś problem</strong><span>Zgłoszenia błędów i prośby o pomoc z logami</span></a>
  <a class="cc2-community-item" href="https://www.facebook.com/groups/1658610779139107" target="_blank" rel="noopener"><strong>Grupa na Facebooku</strong><span>Dziel się wydrukami, wskazówkami i nowościami</span></a>
</div>

<p class="cc2-footnote">CC2 Community to niezależny projekt społecznościowy Neme77 i współtwórców dla ELEGOO Centauri Carbon 2. Nie jest powiązany z firmą ELEGOO. Projekt pozostaje otwarty i darmowy – jeśli Ci pomaga, możesz <a href="https://www.paypal.com/cgi-bin/webscr?cmd=_donations&amp;business=gino.nencioni%40gmail.com&amp;item_name=CC2%20Community%20Firmware&amp;currency_code=EUR" target="_blank" rel="noopener">wesprzeć opiekuna projektu</a>.</p>
