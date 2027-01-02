---
title: První instalace
description: Jak nainstalovat CC2 Community Firmware 4.5 Stable Edition Revision 2 (CC2 Control 1.2.47, nejnovější panel update 1.2.48) na ELEGOO Centauri Carbon 2 nebo Centauri Carbon 2 L.
---

Tento návod vysvětluje, jak nainstalovat **CC2 Community Firmware 4.5 Stable Edition Revision 2** na **ELEGOO Centauri Carbon 2** nebo **Centauri Carbon 2 L** (displej ST7102).

Sjednocený balíček Combo je založen na firmwaru ELEGOO **02.02.00.03** s **SSH** a obsahuje **CC2 Control 1.2.47**. Jedno stažení nese dva samostatně podepsané obrazy a aktualizátor vybere správný pro vaši tiskárnu: klasická CC2 dostane komunitní dotykový displej, CC2L si ponechává původní rozhraní ELEGOO. Po instalaci aktualizujte CC2 Control na nejnovější panel update **1.2.48** přes zvonek v CC2 Control → **Nastavení → Aktualizace**.

<dl class="cc2-meta">
  <div><dt>Verze</dt><dd>Community 4.5 Stable Edition Rev2</dd></div>
  <div><dt>Platí pro</dt><dd>CC2 a CC2 L (Carbon)</dd></div>
  <div><dt>Základ</dt><dd>ELEGOO 02.02.00.03 + SSH</dd></div>
  <div><dt>Potřebujete</dt><dd>USB disk (FAT32) a počítač</dd></div>
</dl>

:::note[Pro koho je tento návod]
Popisuje **první instalaci z původního firmwaru ELEGOO**. Pokud už Community firmware máte nainstalovaný, postupujte podle návodu [Aktualizace firmwaru](/cs/updating-firmware/).
:::

:::note[Pouze modely Carbon]
Centauri 2 a Centauri 2 L **bez** označení Carbon jsou vyloučeny.
:::

## 1. Stáhněte firmware

Stáhněte sjednocený balíček firmwaru Combo z oficiálního vydání na GitHubu:

```text
cc2_02.02.00.03_Community_4_5_Stable_Edition_Rev2_1_2_47.combo.zip.sig
```

- [Vydání Community 4.5 Stable Edition Revision 2](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/V4.5-Stable-Rev2-1.2.47)
- [Všechna vydání Community Firmware](https://github.com/Neme77/centauri-carbon-2-community/releases)
- [Co je nového v Community 4.5](/cs/whats-new-4-5/)
- [Návod k instalaci – INSTALL_COMBO](https://github.com/Neme77/centauri-carbon-2-community/blob/main/docs/INSTALL_COMBO.md)

Toto je kompletní balíček firmwaru pro oba modely Carbon.

:::danger[Nestahujte]
ZIP se zdrojovým kódem, volitelnou sadu displeje ani aktualizaci pouze pro CC2 Control – pokud postupujete podle tohoto návodu.
:::

## 2. Ověřte kontrolní součet SHA-256

Před instalací ověřte, že stažený soubor odpovídá oficiálnímu kontrolnímu součtu:

```text
04296720d6a2de16816f608b3443bdfa6c3e7281d56dd7cf95752a5db41d5f10
```

### Windows (PowerShell)

Otevřete PowerShell ve složce se staženým firmwarem a spusťte:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath ".\cc2_02.02.00.03_Community_4_5_Stable_Edition_Rev2_1_2_47.combo.zip.sig"
```

Porovnejte zobrazený hash s očekávaným SHA-256 výše.

:::caution[Hashe se neshodují?]
**Soubor neinstalujte.** Stáhněte jej znovu a ještě jednou ověřte.
:::

## 3. Připravte USB disk

1. Použijte USB disk s FAT32, který tiskárna načte.
2. Zkopírujte stažený soubor `.combo.zip.sig` přímo do kořenového adresáře USB disku.
3. Ponechte původní název souboru a příponu a poté ověřte kopii.

:::danger[Nedělejte následující]
- Nerozbalujte archiv.
- Nepřejmenovávejte jej na `update.bin`.
- Nekopírujte pouze soubory uvnitř archivu.
- Neupravujte stažený balíček.
:::

## 4. Instalace Community firmware

### Před spuštěním

- Potvrďte model a cestu upgradu. **CC2L si ponechává původní dotykový displej ELEGOO.**
- I s trial panelem 1.2.47 potřebujete tento celý balíček Combo kvůli opravě pro ElegooSlicer.
- Pokud používáte volitelný polopůvodní styl displeje, nejprve obnovte standardní komunitní grafiku pomocí složky předchozí sady a potvrzení. Pokud jste použili jiný způsob obnovy nebo je nainstalovaný základ nejistý, požádejte o kontrolu kompatibility.
- Ujistěte se, že tiskárna je nečinná a vychladlá, cílové teploty topení jsou na nule a neběží žádný tisk.
- Dokončete jakoukoli probíhající operaci Canvas a požadovaný restart. Zastavte se, pokud připojený Canvas není rozpoznán.
- Uchovejte dostupné zálohy na PC: nastavení sítě, kalibraci, meshe, profily a Control. Export Control pokrývá pouze jeho vlastní data aplikace. Pokud existují, uchovejte deník RFID a původní zálohu .44.
- Ponechte tiskárnu připojenou k napájení.

### Postup instalace

1. Vložte USB disk do tiskárny.
2. Na displeji tiskárny otevřete **Nastavení → Zkontrolovat aktualizace → Offline Update**. Popisky se mohou lišit.
3. Vyberte stažený balíček `.combo.zip.sig`.
4. Instalaci jednou potvrďte.
5. Počkejte, než se dokončí instalace a automatický restart. První spuštění může trvat déle.

:::caution[Nevytahujte USB disk ani nepřerušujte instalaci]
Ponechte tiskárnu připojenou k napájení a USB disk připojený, dokud aktualizace a restart neskončí. **Panel Update** přijímá pouze balíčky panelu. Zastavte se, pokud soubor chybí nebo je odmítnut.
:::

## 5. Ověřte instalaci

Po restartu tiskárny:

- Tiskárna se spustí normálně.
- Základní verze firmwaru je `02.02.00.03` a SSH je dostupné.
- CC2 Control hlásí verzi **1.2.47** (verze obsažená v balíčku Combo) – otevřete `http://PRINTER-IP:8081`. Poté nainstalujte nejnovější panel update **CC2 Control 1.2.48** přes zvonek v **Nastavení → Aktualizace**.
- Živá telemetrie, teploty, síť, kalibrace a Canvas (pokud je připojen) fungují.
- Vaše uložené nastavení a data jsou stále přítomny.

:::caution[Teploty chybí, Canvas bliká nebo Control čeká?]
Vyhněte se tisku, zahřívání i opakování pokusu. Uchovejte zprávy a hlášení a požádejte o pomoc na [Discordu](https://discord.gg/FGfCaFpm38).
:::

## 6. Důležité poznámky

- Tovární reset není potřeba.
- Běžná instalace Community 4.5 vyžaduje jen USB disk: žádný FEL, žádný XFEL ani CC2 Assist.
- Volitelná sada **polopůvodního displeje** (pouze klasická CC2) se instaluje z PC **poté**, co Combo funguje a CC2 Control je aktualizován na 1.2.48: použijte odpovídající sadu `CC2-SemiOriginal-Display-4.5-Rev2-1.2.47-1.2.48.zip`, rozbalte ji, přečtěte si `README-FIRST.txt`, spusťte `Check.cmd` a poté `Install.cmd` jen tehdy, pokud kontrola projde; `Restore.cmd` vrátí komunitní vzhled. Instalátor kontroluje software tiskárny a build Controlu stejně jako grafiku.
- **Canvas:** běžná aktualizace na Community 4.5 nevyžaduje obnovu Canvas. **Před přeinstalováním firmwaru tiskárny ELEGOO obnovte původní firmware Canvas, pokud jste jej upravovali** – samotné vypnutí RFID nestačí. V Control otevřete **Nastavení → Integrace → Firmware Canvas** a obnovu dokončete.
- **Clean C2.1 se SSH** je samostatný volitelný komunitní obraz, který vrátí tiskárnu k rozhraní a službám ELEGOO přes **Offline Update** se zachovaným SSH. Existuje vydání pro **klasickou CC2** a samostatné vydání pro **CC2L (ST7102)** – testovaná cesta pro CC2L vychází z dřívějšího základu firmwaru s původním firmwarem Canvasu; před použitím z jiného základu si vyžádejte potvrzení. CC2 Control nebude dostupný a uživatelská data mohou zůstat na disku. Nejprve si přečtěte příslušný návod.
- Ověření: oba podepsané obrazy byly přečteny na PC; spuštění, RFID a místní nahrávání přes ElegooSlicer byly ověřeny na klasické CC2 a spuštění bylo potvrzeno na CC2L ST7102 s buildem Revision 2. Nové balíčky CC2 Assist a displeje byly zkontrolovány offline.

### Stávající instalace Community Firmware

Pro upgrady ze stávající komunitní instalace si před pokračováním přečtěte návod [Aktualizace firmwaru](/cs/updating-firmware/).

## Co dál?

- [Co je nového v Community 4.5](/cs/whats-new-4-5/) – novinky Revision 2 a Stable Edition, plus Appearance studio, Simple Screw Tilt, vylepšení tisku, kamery a kalibrace.
- [Aktualizace firmwaru](/cs/updating-firmware/) – postup aktualizace, panel update CC2 Control 1.2.48, volitelná sada displeje, CC2 Assist 7.5.0 a Clean C2.1.
- [CC2 Assist](/cs/cc2-assist/) – zálohy, úklid a obnova ve Windows.

## Oficiální zdroje

- [CC2 Community Firmware – GitHub repozitář](https://github.com/Neme77/centauri-carbon-2-community)
- [Vydání Community Firmware](https://github.com/Neme77/centauri-carbon-2-community/releases)
- [Vydání V4.5-Stable-Rev2-1.2.47](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/V4.5-Stable-Rev2-1.2.47)
