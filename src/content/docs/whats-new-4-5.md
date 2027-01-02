---
title: What's new in Community 4.5
description: Highlights of Community Firmware 4.5 Stable Edition Revision 2 and the latest CC2 Control 1.2.48 for the ELEGOO Centauri Carbon 2.
---

**Community Firmware 4.5 Stable Edition Revision 2 · ELEGOO 02.02.00.03 · SSH**

**Latest CC2 Control:** 1.2.48 – panel update for Revision 2 (the Combo includes CC2 Control 1.2.47).

One firmware download for both Centauri Carbon 2 models: the unified **Combo** carries two individually signed images and the printer's updater selects the right one for the hardware.

| Printer | What appears after the update |
| --- | --- |
| **Centauri Carbon 2** · classic | Community touchscreen and CC2 Control. The semi-original style is optional. |
| **Centauri Carbon 2 L** · ST7102 | Original ELEGOO touchscreen and driver with the same CC2 Control in your browser. |

:::note[Latest release]
This page describes the latest Community Firmware release, **4.5 Stable Edition Revision 2** (includes CC2 Control 1.2.47, base ELEGOO 02.02.00.03), and the latest **CC2 Control 1.2.48** panel update.
:::

:::caution[Carbon models only]
Centauri 2 and Centauri 2 L without Carbon are excluded. A normal update needs only a USB drive and **Offline Update**; the browser's **Panel Update** accepts panel packages only.
:::

---

## Downloads

| Package | What it is | Where |
| --- | --- | --- |
| **Unified firmware (Combo)** | `cc2_02.02.00.03_Community_4_5_Stable_Edition_Rev2_1_2_47.combo.zip.sig` – CC2 + CC2L ST7102, includes CC2 Control 1.2.47 | [V4.5-Stable-Rev2-1.2.47 release](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/V4.5-Stable-Rev2-1.2.47) |
| **CC2 Control 1.2.48 panel update** | `CC2_Control_1.2.48_45SE_Panel_Update.cc2update` (CC2 classic) · `CC2L_Control_1.2.48_45SE_Panel_Update.cc2update` (CC2L ST7102) – panel-only update for Revision 2, installed from the bell or manually | [CC2-Control-1.2.48-45SE release](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2-Control-1.2.48-45SE) |
| **Semi-original display** | Optional, classic CC2 only. Community controls in the familiar ELEGOO Home layout. Use the kit matching CC2 Control 1.2.48. | [Display kit](https://github.com/Neme77/centauri-carbon-2-community/releases/download/CC2-Control-1.2.48-45SE/CC2-SemiOriginal-Display-4.5-Rev2-1.2.47-1.2.48.zip) |
| **CC2 Assist 7.5.0** | Separate Windows x64 maintenance tool: backups, archive cleanup, package/version checks and Canvas restore. Recognises public Revision 2 versions 1.2.47 and 1.2.48. | [CC2 Assist 7.5.0 release](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2-Assist-7.5.0-Rev2-1.2.48) |
| **Clean C2.1 with SSH** | Optional return image: ELEGOO interface and services with SSH, without CC2 Control. Separate releases exist for classic CC2 and for CC2L (ST7102). | [Classic CC2](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2-Clean-C2.1-SSH) · [CC2L](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2L-Clean-C2.1-SSH) |
| **Builder and source** | For developers: assembly guide and the Control source used for signing. | [Revision 2 release](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/V4.5-Stable-Rev2-1.2.47) · [Control 1.2.48 source](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2-Control-1.2.48-45SE) |

**SHA-256:**

```text
04296720d6a2de16816f608b3443bdfa6c3e7281d56dd7cf95752a5db41d5f10  cc2_02.02.00.03_Community_4_5_Stable_Edition_Rev2_1_2_47.combo.zip.sig
7ea5cdb2206aeee35e0b33237ddb567871f453fd409e6c0662c9ad3fda4f18a2  CC2_Control_1.2.48_45SE_Panel_Update.cc2update
2905d38ca8389724f0b14b3bc46b654671c291511509c520decdd0c3e5a03c34  CC2L_Control_1.2.48_45SE_Panel_Update.cc2update
6cf421dbaaebd40431e4be3467b474f45f3ab80d1a511ffd52a10960447c896d  CC2-SemiOriginal-Display-4.5-Rev2-1.2.47-1.2.48.zip
```

The full installation guide is [docs/INSTALL_COMBO.md](https://github.com/Neme77/centauri-carbon-2-community/blob/main/docs/INSTALL_COMBO.md) (English and Italian).

---

## What's new in CC2 Control 1.2.48

The **CC2 Control 1.2.48** panel update brings:

- **Canvas** – Auto refill now shows an explicit **Off** when the printer reports it; missing data stays unreported. With **Match material only** enabled, Control waits up to 10 seconds for delayed slot data and explains skipped changes. It never retries an automatic load for the same runout.
- **Chamber light** – open **Settings → Integrations** and look for the lightbulb. Enable the card to see the timer and print actions, then save. The timer keeps the idle time already counted if MQTT reports arrive late and local checks still confirm idle.
- **Printer status** – if Control stays on **Initializing**, it can request a fresh MQTT status while the printer is in standby, even with the browser closed. This cannot clear an emergency stop or resume a print.
- **Spoolman** – linked spools use the explicit starting weight of the individual spool before the filament default. An estimate no longer overwrites saved capacity.
- **Prepare** – on the classic Community touchscreen, locked movement controls stay visible but dimmed during printing. They remain locked. The semi-original style and CC2L ST7102 graphics stay unchanged.
- **Russian** – shorter text keeps all 2,423 translation keys within the existing size limit.

Thanks to **Foddix** for [Spoolman #564](https://github.com/Neme77/centauri-carbon-2-community/pull/564), **DooshPastesh** for [Canvas #566](https://github.com/Neme77/centauri-carbon-2-community/issues/566), **k69sknk** for [lighting #556](https://github.com/Neme77/centauri-carbon-2-community/issues/556), **Jiří Heider (HeiderakCZ)** for the MQTT report, and **Mr. Deshmukh** and **BlackRose67** for documenting Prepare. **Neme77** implemented and integrated the panel changes in [#567](https://github.com/Neme77/centauri-carbon-2-community/pull/567).

:::note[How to update to 1.2.48]
Already on public 1.2.47 from Revision 2? Use the bell in CC2 Control to update just the panel – you confirm the download and installation in **Settings → Updates**. The Revision 2 Combo still includes 1.2.47; install that Combo first if you are on an earlier base. Private builds and same-version updates are excluded. Details: [Updating firmware](/updating-firmware/#2-cc2-control-updates).
:::

## What's new in Revision 2

- **ElegooSlicer with an ELEGOO account connected.** You can send a print to the printer's local IP using its LAN code while LAN Only is off. This fix needs the native component in the full Combo and includes the LAN Only fix for [#544](https://github.com/Neme77/centauri-carbon-2-community/issues/544). Even with the 1.2.47 trial panel, the ElegooSlicer change requires this full Combo.
- **Calibrations hub.** **Calibrations** brings together Input Shaper, hotend and bed PID, load cell tools and Rotation Distance. Use **Home All** right on the Input Shaper card, then confirm calibration separately; dashboard shortcuts still open the relevant tool. Thanks to Jiří Heider ([HeiderakCZ](https://github.com/HeiderakCZ)) for [#549](https://github.com/Neme77/centauri-carbon-2-community/pull/549).
- **Automatic chamber light** (optional). Turn it on at print start, choose what happens after a successful print and set an idle timeout. Turning the light back on manually while idle starts a full new countdown. Thanks to k69sknk for [#556](https://github.com/Neme77/centauri-carbon-2-community/issues/556) and Neme77 for [#560](https://github.com/Neme77/centauri-carbon-2-community/pull/560).
- **Trusted hostnames** under **Settings → Connections** allow up to eight names for this printer. DNS, the display name and the HTTPS certificate remain separate. Thanks to drhead for [#555](https://github.com/Neme77/centauri-carbon-2-community/issues/555) and Neme77 for [#558](https://github.com/Neme77/centauri-carbon-2-community/pull/558).
- **RFID status** reuses the result for an unchanged running application; RFID actions still check it again. Thanks to AJIADb9 for [#548](https://github.com/Neme77/centauri-carbon-2-community/pull/548), including the earlier motion retry and MQTT improvements.
- **Hungarian translations** with clearer safety, heating and calibration messages. Thanks to pezso92 for [#559](https://github.com/Neme77/centauri-carbon-2-community/pull/559).

## Also new in the Stable Edition

- **OctoEverywhere** now opens CC2 Control through **Connect**. Update the OctoEverywhere plugin, set `frontend_port = 8081` under `[relay]` in `octoeverywhere.conf` and restart the plugin. This applies to the default HTTP panel; with the optional HTTPS password enabled, protected remote access needs a separate compatible Companion configuration.
- **Home Assistant · MQTT Discovery** adds four read-only sensors – printer state, print progress, nozzle temperature and bed temperature. Use your existing MQTT broker with discovery enabled and the default prefix. Configure the printer under **Settings → Integrations → Home Assistant** and confirm with your LAN code. Off by default; the printer publishes data and accepts no commands through this integration.
- **Panel access** offers optional password protection over HTTPS. Configure the certificate before enabling protection; this setting is independent of SSH.
- **Remember LAN code** saves the code in the browser after the printer verifies it. When panel protection is enabled, sign in first.
- **LAN Only** includes the fix for the ElegooSlicer upload error 408 ([#544](https://github.com/Neme77/centauri-carbon-2-community/issues/544)); the fix ships in the complete firmware.
- **Faster responses** – the panel ships the start page and translations compressed, shortens waits on motion retries and clarifies job state after a lost MQTT reply. Thanks to AJIADb9.
- **Canvas RFID** now checks older profiles after a firmware migration. If a restore stays in phase 9, keep the journal and original .44 backup and archive the marker only when Control verifies the migration and asks for confirmation. Thanks to ken4157 for helping test reconciliation.
- **Native calibration** offers a separate confirmation and backup before repairing supported file permissions. Reset only the groups you need and recalibrate before printing.
- **Themes and printing** – save themes from suggested starting points and optionally preselect bed calibration for every print. Compatible jobs use the adaptive mesh; other jobs replace the saved mesh for that side with a full 11 × 11 mesh. Thanks to Jiří Heiderak ([HeiderakCZ](https://github.com/HeiderakCZ)).
- **Build plates & nozzles** – backed-up reset of the plate library and separate resets for selected native calibrations with conditional undo. Recalibrate affected groups before printing.
- **Hungarian** translation updates and shorter Russian labels.

## Included from Community 4.5

The following features arrived with Community 4.5 and remain part of the Stable Edition.

### Make the dashboard yours

Open **Appearance** in the sidebar, or choose **Settings → Appearance → Open appearance studio**. The studio changes CC2 Control in the browser; the printer's touchscreen keeps its own look.

| In the studio | What you can do |
| --- | --- |
| **Themes** | Start with a preset such as dark **Ember** or light **Rose**, pick colours or enter hex values, preview the result and check contrast before saving a named palette. |
| **Layouts and widgets** | Keep Classic or create a custom layout. Choose columns, show or hide widgets, resize them and change their order by dragging or using the arrows. |
| **Profiles** | Save different setups for different tasks — for example camera and job progress first for monitoring, then temperatures and fans for tuning. |
| **Advanced settings** | Adjust font, text scale, density, spacing, rounded corners and animations. Export a theme or your appearance settings as JSON and import them on another setup. |

- **Printer name** (**Settings → Appearance**) appears in the browser tab and page header, is carried in backups and can identify the slot in Spoolman — handy when several printers share one Spoolman library.
- European Portuguese was added to the browser interface; CC2 Control now speaks 12 languages.

<a href="/images/cc2-control/control-appearance.png"><img src="/images/cc2-control/control-appearance.png" alt="CC2 Control – Appearance settings and theme selection" width="640"></a>

### Connections and startup

- A static Wi-Fi address is set before the native DHCP starts. Control restores missing addresses, routes and routing rules on verified connections.
- With Wi-Fi selected, an absent USB Ethernet adapter no longer holds up camera startup; a connected adapter still follows the normal checks.
- Switch between LAN and Wi-Fi in either direction. **Confirm** and **Cancel** appear only when the network manager is waiting for a decision; new settings still need confirmation at the new address.
- After USB Ethernet setup, Control checks the new boot and the printer and camera services before inviting you to enable the adapter. Both models check Ethernet independently of isolated RFID data.

### Controls and the classic touchscreen

- Manual **Z moves of 30 and 50 mm** are available after homing when fresh data confirms the printer is idle and still, and the destination is within native limits (0–256 mm).
- **Homing order**: choose the original order or **Y → X → Z** for manual **Home All** in Control. Print startup, calibration and individual axes keep their original behaviour.
- A **restart** is available from Control and from Settings on the classic display, with confirmation and state checks; the top-bar restart control arms only for an idle printer.
- Check the **printhead sensor**, cancel a snapped-filament recovery, share Console shortcuts and set a live camera URL (HTTPS dashboards default to `/camera/`).
- Optional **Home nozzle and plate menus**: long-press pop-ups on compatible Community 4.5 displays, enabled by a switch in **Settings → Integrations** (off by default).
- With a paired **Panda Breath** or **Dragon Breath** and pop-ups enabled, hold the chamber temperature to open the accessory controls; a short tap keeps its usual action.
- **Simple Screw Tilt** in Bed Levelling runs Klipper's `SCREWS_TILT_CALCULATE` for the four bed screws: one four-corner measurement, Klipper's screw-thread table (CW-M3 … CCW-M6, default CCW-M4), an optional common direction, and a to-scale bed drawing with numbered screws and turn arrows.

### Printing, camera and integrations

- The dashboard uses the printer's current-job percentage while printing or paused and falls back to file progress. Large G-code previews load on demand, so printing takes priority.
- Both classic display styles signal the end of a recorded print to the timelapse service; Control checks the reported video path and size and rejects incomplete downloads. Videos can be downloaded directly from local storage.
- Local **read-only print events** include short replay and explicit gaps for clients such as Home Assistant.
- **Spoolman**: deleted spools leave active stock after two confirmed syncs while history and loaded slots are preserved.
- **Files**: opens in Internal memory; switch to USB at the top, use the breadcrumb, search the current folder and its subfolders, and upload into the folder currently open with the full destination path shown.
- **Print dialog**: preselects the single Canvas slot holding the G-code's filament (same material and colour, slot not empty); the operator still confirms the start.
- **Object exclusion** follows the active job even when a file name is reused, and requires fresh MQTT status.
- **Canvas purge controls** **I** (fan command) and **K** (maximum segment length) inherit the printer settings until enabled. Control records filament-source evidence for each job; end-of-print purging is unchanged.

### Canvas, RFID and filament

- Supported migrations retain the journal and original backup; Control recognises a valid RFID reactivation after a migrated configuration was restored and disabled, and can archive a verified leftover marker with confirmation.
- RFID stays opt-in under **Settings → Integrations** — review material, colour and temperatures before assigning a tag to a slot. External-spool printing remains available.
- With tracking enabled, each Canvas slot shows **grams remaining** and a bar that turns amber when stock is low.
- An optional **Spoolman slot field** (`cc2_slot`, labels such as `CC2 Canvas 1` … `CC2 External`) shows where every spool is; search spools by ID, sync on demand and see sync feedback in your language.
- **Spool inventory** distinguishes translucent and transparent spools while keeping RGB matching for Canvas.

### Calibration, diagnostics and everyday improvements

- **Bed PID tuning** waits up to 30 minutes for the printer to finish; saving PID values remains an explicit action. Application backups stay compatible across firmware families when model, schema and checksum match.
- **Settings → About** lists the firmware versions the printer reports (base firmware, MCU and other parts) next to the Community version, and explains update requirements.
- For 35 recognised ELEGOO error codes without a native message, Control shows ELEGOO's explanation with a link to the matching help page.
- The plate menu closes correctly when scrolling; manual preheat rejects malformed temperatures; a plausible browser clock can correct an uninitialised printer clock while idle.
- Compatible browsers receive gzip-compressed pages and translations; network settings persist across restarts and DHCP repair is limited to verified mismatches.
- **CC2 Assist** handles native meshes and calibration backups separately from Control preferences.

---

## CC2 Control in pictures

Real printer screenshots (Swamp theme). Click a picture for the full view.

**Dashboard – live camera, quick actions and printer status**

<a href="/images/cc2-control/control-dashboard.png"><img src="/images/cc2-control/control-dashboard.png" alt="CC2 Control Dashboard in the Swamp theme, with live camera and printer status" width="760"></a>

**Control – movement, temperatures, cooling and live Z offset**

<a href="/images/cc2-control/control-control.png"><img src="/images/cc2-control/control-control.png" alt="CC2 Control: Movement, temperatures, cooling and live Z offset" width="640"></a>

**Canvas – slots, colours and external spool controls**

<a href="/images/cc2-control/control-canvas.png"><img src="/images/cc2-control/control-canvas.png" alt="CC2 Control: Canvas slots, colours and external spool controls" width="640"></a>

**Bed mesh – interactive 3D mesh and saved profiles**

<a href="/images/cc2-control/control-bed-mesh.png"><img src="/images/cc2-control/control-bed-mesh.png" alt="CC2 Control: Interactive 3D bed mesh and saved profiles" width="640"></a>

**Files – G-code files, previews and local upload**

<a href="/images/cc2-control/control-files.png"><img src="/images/cc2-control/control-files.png" alt="CC2 Control: G-code files, previews and local upload" width="640"></a>

**Current job, camera and object exclusion**

<a href="/images/cc2-control/control-job.png"><img src="/images/cc2-control/control-job.png" alt="CC2 Control: Current job, camera and object exclusion" width="640"></a>

**Print queue and prepared copies**

<a href="/images/cc2-control/control-queue.png"><img src="/images/cc2-control/control-queue.png" alt="CC2 Control: Print queue and prepared copies" width="640"></a>

**Recorded jobs and print history**

<a href="/images/cc2-control/control-history.png"><img src="/images/cc2-control/control-history.png" alt="CC2 Control: Recorded jobs and print history" width="640"></a>

**Wi-Fi settings and optional USB Ethernet support**

<a href="/images/cc2-control/control-connections.png"><img src="/images/cc2-control/control-connections.png" alt="CC2 Control: Wi-Fi settings and optional USB Ethernet support" width="640"></a>

**Optional integrations and Canvas firmware status**

<a href="/images/cc2-control/control-integrations.png"><img src="/images/cc2-control/control-integrations.png" alt="CC2 Control: Optional integrations and Canvas firmware status" width="640"></a>

**Spool inventory and Spoolman**

<a href="/images/cc2-control/control-spools.png"><img src="/images/cc2-control/control-spools.png" alt="CC2 Control: Spool inventory and Spoolman" width="640"></a>

---

## Install or update

1. Verify the SHA-256 of the downloaded package.
2. Copy the intact `.combo.zip.sig` file to the root of a FAT32 USB drive and verify the copy.
3. With the printer idle, cool and heater targets at zero, open **Settings → Check for updates → Offline Update** on the touchscreen and select the package.
4. Confirm once and keep power and USB connected through the update and reboot. The first boot may take longer.
5. Open `http://PRINTER-IP:8081` and check that CC2 Control reports the included version **1.2.47**, live telemetry, temperatures, network, calibration and Canvas work. If temperatures are missing, Canvas keeps flashing or Control stays pending, do not print, heat or retry – keep the messages and reports.

:::note[Update CC2 Control to 1.2.48]
The Combo above includes CC2 Control **1.2.47**. Right after installing, open the update bell in CC2 Control (or **Settings → Updates**) and install the latest **CC2 Control 1.2.48** panel update. It changes only the web interface – the printer firmware, touchscreen, Canvas firmware and saved calibrations stay as they are. Manual `.cc2update` files for both models are in the [1.2.48 release](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2-Control-1.2.48-45SE). Details: [Updating firmware](/updating-firmware/#2-cc2-control-updates).
:::

:::note[Semi-original display (optional, classic CC2 only)]
First verify that the standard Community graphics work on the Stable Edition and CC2 Control is updated to 1.2.48. Use the matching kit `CC2-SemiOriginal-Display-4.5-Rev2-1.2.47-1.2.48.zip`: extract the separate ZIP on a PC, read `README-FIRST.txt`, keep the folder and receipt for restoration, run `Check.cmd` first and `Install.cmd` only if the check passes. `Restore.cmd` returns to the Community style.
:::

:::note[Return to the ELEGOO interface (Clean C2.1 with SSH)]
Clean C2.1 with SSH is a separate optional Community image installed through **Offline Update** – there is a release for classic CC2 and a separate release for CC2L (ST7102). CC2 Control will be unavailable and user data may remain on disk. Read the dedicated guide first.
:::

:::caution[Canvas warning]
Before reinstalling ELEGOO printer firmware, restore the original Canvas firmware if you modified it — disabling RFID alone leaves the modified firmware in place. In Control open **Settings → Integrations → Canvas firmware**, select the original firmware restore and follow the indicated restarts. Normal Community 4.5 upgrades do not require a Canvas restore.
:::

Full details: [Updating firmware](/updating-firmware/) · [First installation](/first-installation/) · [CC2 Assist](/cc2-assist/)

---

## Release notes

- For Carbon models only. Both signed images were read back on a PC; startup, RFID and local ElegooSlicer uploads were verified on classic CC2, and startup was confirmed on CC2L ST7102 with the Revision 2 build.
- The Revision 2 CC2 Assist and display packages were checked offline.
- The base is ELEGOO 02.02.00.03 with SSH. Clean C2.1 has separate images for classic CC2 and CC2L; the non-Carbon models are excluded.
- Features and controls depend on the printer, accessories and current printer state. The presence of an integration does not mean every accessory or combination has been physically qualified.

---

## Resources

- [V4.5-Stable-Rev2-1.2.47 release notes](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/V4.5-Stable-Rev2-1.2.47)
- [CC2 Control 1.2.48 panel update](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2-Control-1.2.48-45SE)
- [CC2 Assist 7.5.0 (Control 1.2.47 and 1.2.48)](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2-Assist-7.5.0-Rev2-1.2.48)
- [All releases and checksums](https://github.com/Neme77/centauri-carbon-2-community/releases)
- [Installation guide (INSTALL_COMBO)](https://github.com/Neme77/centauri-carbon-2-community/blob/main/docs/INSTALL_COMBO.md)
- [Changelog](https://github.com/Neme77/centauri-carbon-2-community/blob/main/CHANGELOG.md)
- [Contributors and credits](https://github.com/Neme77/centauri-carbon-2-community/blob/main/docs/CONTRIBUTORS.md)
