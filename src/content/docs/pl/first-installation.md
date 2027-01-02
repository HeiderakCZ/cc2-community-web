---
title: Pierwsza instalacja
description: Jak zainstalować CC2 Community Firmware 4.5 Stable Edition Revision 2 (CC2 Control 1.2.47, najnowsza aktualizacja panelu 1.2.48) na ELEGOO Centauri Carbon 2 lub Centauri Carbon 2 L.
---

Ten poradnik wyjaśnia, jak zainstalować **CC2 Community Firmware 4.5 Stable Edition Revision 2** na **ELEGOO Centauri Carbon 2** lub **Centauri Carbon 2 L** (wyświetlacz ST7102).

Ujednolicony pakiet Combo bazuje na firmware ELEGOO **02.02.00.03** z **SSH** i zawiera **CC2 Control 1.2.47**. Jedno pobranie zawiera dwa osobno podpisane obrazy, a instalator wybiera właściwy dla Twojej drukarki: klasyczna CC2 otrzymuje ekran dotykowy społeczności, a CC2L zachowuje oryginalny interfejs ELEGOO. Po instalacji zaktualizuj CC2 Control do najnowszej aktualizacji panelu **1.2.48** przez dzwonek w CC2 Control → **Ustawienia → Aktualizacje**.

<dl class="cc2-meta">
  <div><dt>Wersja</dt><dd>Community 4.5 Stable Edition Rev2</dd></div>
  <div><dt>Dotyczy</dt><dd>CC2 i CC2 L (Carbon)</dd></div>
  <div><dt>Baza</dt><dd>ELEGOO 02.02.00.03 + SSH</dd></div>
  <div><dt>Potrzebujesz</dt><dd>dysku USB (FAT32) i komputera</dd></div>
</dl>

:::note[Dla kogo jest ten poradnik]
Opisuje **pierwszą instalację z oryginalnego firmware ELEGOO**. Jeśli Community Firmware jest już zainstalowany, przejdź do poradnika [Aktualizacja firmware](/pl/updating-firmware/).
:::

:::note[Tylko modele Carbon]
Centauri 2 i Centauri 2 L **bez** oznaczenia Carbon są wykluczone.
:::

## 1. Pobierz firmware

Pobierz ujednolicony pakiet firmware Combo z oficjalnego wydania na GitHubie:

```text
cc2_02.02.00.03_Community_4_5_Stable_Edition_Rev2_1_2_47.combo.zip.sig
```

- [Wydanie Community 4.5 Stable Edition Revision 2](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/V4.5-Stable-Rev2-1.2.47)
- [Wszystkie wydania Community Firmware](https://github.com/Neme77/centauri-carbon-2-community/releases)
- [Co nowego w Community 4.5](/pl/whats-new-4-5/)
- [Instrukcja instalacji – INSTALL_COMBO](https://github.com/Neme77/centauri-carbon-2-community/blob/main/docs/INSTALL_COMBO.md)

To kompletny pakiet firmware dla obu modeli Carbon.

:::danger[Nie pobieraj]
Pliku ZIP z kodem źródłowym, opcjonalnego zestawu wyświetlacza ani aktualizacji przeznaczonej wyłącznie dla CC2 Control – jeśli postępujesz według tego poradnika.
:::

## 2. Zweryfikuj sumę kontrolną SHA-256

Przed instalacją sprawdź, czy pobrany plik jest zgodny z oficjalną sumą kontrolną:

```text
04296720d6a2de16816f608b3443bdfa6c3e7281d56dd7cf95752a5db41d5f10
```

### Windows (PowerShell)

Otwórz PowerShell w folderze z pobranym firmware i uruchom:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath ".\cc2_02.02.00.03_Community_4_5_Stable_Edition_Rev2_1_2_47.combo.zip.sig"
```

Porównaj wyświetlony skrót z oczekiwaną sumą SHA-256 powyżej.

:::caution[Sumy się nie zgadzają?]
**Nie instaluj pliku.** Pobierz go ponownie i sprawdź jeszcze raz.
:::

## 3. Przygotuj dysk USB

1. Użyj dysku USB z systemem FAT32, który drukarka odczyta.
2. Skopiuj pobrany plik `.combo.zip.sig` bezpośrednio do katalogu głównego dysku USB.
3. Zachowaj oryginalną nazwę pliku i rozszerzenie, a następnie zweryfikuj kopię.

:::danger[Nie rób tego]
- Nie rozpakowuj archiwum.
- Nie zmieniaj nazwy pliku na `update.bin`.
- Nie kopiuj tylko plików z wnętrza archiwum.
- Nie modyfikuj pobranego pakietu.
:::

## 4. Instalacja Community firmware

### Przed rozpoczęciem

- Potwierdź model i ścieżkę aktualizacji. **CC2L zachowuje oryginalny ekran dotykowy ELEGOO.**
- Nawet z panelem trial 1.2.47 potrzebujesz tego pełnego pakietu Combo ze względu na poprawkę dla ElegooSlicera.
- Jeśli używasz opcjonalnego półoryginalnego stylu wyświetlacza, najpierw przywróć standardową grafikę społeczności, korzystając z poprzedniego folderu zestawu i potwierdzenia. Jeśli użyłeś innej metody przywracania lub baza jest niepewna, poproś o sprawdzenie zgodności.
- Upewnij się, że drukarka jest bezczynna i wystygła, docelowe temperatury grzałek wynoszą zero i nie trwa żaden wydruk.
- Dokończ każdą trwającą operację Canvas i wymagany restart. Zatrzymaj się, jeśli podłączony Canvas nie jest rozpoznawany.
- Zachowaj dostępne kopie zapasowe na komputerze: ustawienia sieci, kalibrację, mapy stołu (meshe), profile i Control. Eksport Control obejmuje tylko własne dane aplikacji. Jeśli istnieją, zachowaj dziennik RFID i oryginalną kopię zapasową .44.
- Pozostaw drukarkę podłączoną do zasilania.

### Procedura instalacji

1. Włóż dysk USB do drukarki.
2. Na ekranie drukarki otwórz **Settings → Check for updates → Offline Update**. Etykiety mogą się różnić.
3. Wybierz pobrany pakiet `.combo.zip.sig`.
4. Potwierdź instalację jeden raz.
5. Poczekaj na zakończenie instalacji i automatyczny restart. Pierwsze uruchomienie może potrwać dłużej.

:::caution[Nie wyjmuj dysku USB ani nie przerywaj instalacji]
Pozostaw drukarkę podłączoną do zasilania, a dysk USB podłączony, dopóki aktualizacja i restart się nie zakończą. **Panel Update** przyjmuje tylko pakiety panelu. Zatrzymaj się, jeśli plik jest niedostępny lub odrzucony.
:::

## 5. Zweryfikuj instalację

Po restarcie drukarki:

- Drukarka uruchamia się normalnie.
- Bazowa wersja firmware to `02.02.00.03`, a SSH jest dostępne.
- CC2 Control zgłasza wersję **1.2.47** (wersja zawarta w pakiecie Combo) – otwórz `http://PRINTER-IP:8081`. Następnie zainstaluj najnowszą aktualizację panelu **CC2 Control 1.2.48** przez dzwonek w **Ustawienia → Aktualizacje**.
- Telemetria na żywo, temperatury, sieć, kalibracja i Canvas (jeśli podłączony) działają.
- Twoje zapisane ustawienia i dane są nadal obecne.

:::caution[Brakuje temperatury, Canvas miga lub Control czeka?]
Nie drukuj, nie podgrzewaj i nie ponawiaj próby. Zachowaj komunikaty i raporty i poproś o pomoc na [Discordzie](https://discord.gg/FGfCaFpm38).
:::

## 6. Ważne uwagi

- Przywracanie ustawień fabrycznych nie jest potrzebne.
- Zwykła instalacja Community 4.5 wymaga tylko dysku USB: bez FEL, bez XFEL i bez CC2 Assist.
- Opcjonalny zestaw **półoryginalnego wyświetlacza** (tylko klasyczna CC2) instaluje się z komputera **po** uruchomieniu Combo i aktualizacji CC2 Control do 1.2.48: użyj pasującego zestawu `CC2-SemiOriginal-Display-4.5-Rev2-1.2.47-1.2.48.zip`, rozpakuj go, przeczytaj `README-FIRST.txt`, uruchom `Check.cmd`, a następnie `Install.cmd` tylko wtedy, gdy test przejdzie; `Restore.cmd` przywraca wygląd społeczności. Instalator sprawdza oprogramowanie drukarki i build Controlu, a także grafikę.
- **Canvas:** zwykła aktualizacja do Community 4.5 nie wymaga przywracania Canvas. **Przed ponowną instalacją firmware drukarki ELEGOO przywróć oryginalny firmware Canvas, jeśli go modyfikowałeś** – samo wyłączenie RFID nie wystarczy. W Control otwórz **Settings → Integrations → Canvas firmware** i zakończ przywracanie.
- **Clean C2.1 z SSH** to osobny opcjonalny obraz społeczności, który przywraca interfejs i usługi ELEGOO przez **Offline Update**, zachowując SSH. Istnieje wydanie dla **klasycznej CC2** oraz osobne wydanie dla **CC2L (ST7102)** – przetestowana ścieżka CC2L zaczyna się od wcześniejszej bazy firmware z oryginalnym firmware Canvas; przed użyciem z innej bazy poproś o potwierdzenie. CC2 Control będzie niedostępny, a dane użytkownika mogą pozostać na dysku. Najpierw przeczytaj dedykowany poradnik.
- Weryfikacja: oba podpisane obrazy zostały odczytane na komputerze; uruchomienie, RFID i lokalne przesyłanie przez ElegooSlicer zweryfikowano na klasycznej CC2, a uruchomienie potwierdzono na CC2L ST7102 z buildem Revision 2. Nowe pakiety CC2 Assist i wyświetlacza sprawdzono offline.

### Istniejące instalacje Community Firmware

W przypadku aktualizacji z istniejącej instalacji społeczności przed kontynuowaniem zapoznaj się z poradnikiem [Aktualizacja firmware](/pl/updating-firmware/).

## Co dalej?

- [Co nowego w Community 4.5](/pl/whats-new-4-5/) – nowości Revision 2 i Stable Edition oraz Appearance studio, Simple Screw Tilt, ulepszenia druku, kamery i kalibracji.
- [Aktualizacja firmware](/pl/updating-firmware/) – procedura aktualizacji, aktualizacja panelu CC2 Control 1.2.48, opcjonalny zestaw wyświetlacza, CC2 Assist 7.5.0 i Clean C2.1.
- [CC2 Assist](/pl/cc2-assist/) – kopie zapasowe, czyszczenie i odzyskiwanie w Windows.

## Oficjalne źródła

- [CC2 Community Firmware – repozytorium GitHub](https://github.com/Neme77/centauri-carbon-2-community)
- [Wydania Community Firmware](https://github.com/Neme77/centauri-carbon-2-community/releases)
- [Wydanie V4.5-Stable-Rev2-1.2.47](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/V4.5-Stable-Rev2-1.2.47)
