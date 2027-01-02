---
title: Updating firmware
description: How to update CC2 Community Firmware to Community 4.5 Stable Edition Revision 2 and install the latest CC2 Control 1.2.48 panel update, plus the optional extras.
---

This guide explains how to update an existing CC2 Community Firmware installation on the **ELEGOO Centauri Carbon 2** and **Centauri Carbon 2 L**. The latest release is **Community 4.5 Stable Edition Revision 2** (ELEGOO `02.02.00.03` with SSH, includes CC2 Control 1.2.47). The latest CC2 Control is **1.2.48** – a panel-only update for Revision 2, installed from CC2 Control → **Settings → Updates**.

There are two different types of updates:

1. **Firmware update** – updates the complete Community Firmware installation, including CC2 Control, through the printer's **Offline Update**.
2. **CC2 Control update** – updates the web control application separately where a release offers an application-only package.

:::caution[Check first]
Always check which update applies to your current installation before downloading anything.
:::

## 1. Updating to Community 4.5 Stable Edition Revision 2

The current release is:

**Community 4.5 Stable Edition Revision 2 · CC2 Control 1.2.47 · ELEGOO 02.02.00.03 · SSH**

**Upgrade path:** you can install this Combo directly over an existing Community Firmware installation on either model, and over compatible Clean SSH bases. Ask for a compatibility check before upgrading a customized or unidentified base. Even with the 1.2.47 trial panel you need this full Combo for the ElegooSlicer change – skip Clean and any intermediate Panel Update.

**One firmware download for both models:** the Combo carries two individually signed images and the printer's updater selects the right one for the hardware.

| Printer | What appears after the update |
| --- | --- |
| **Centauri Carbon 2** · classic | Community touchscreen and CC2 Control. The semi-original style is optional. |
| **Centauri Carbon 2 L** · ST7102 | Original ELEGOO touchscreen and driver with the same CC2 Control in your browser. |

**Package:** `cc2_02.02.00.03_Community_4_5_Stable_Edition_Rev2_1_2_47.combo.zip.sig`

- [Community 4.5 Stable Edition Revision 2 release](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/V4.5-Stable-Rev2-1.2.47)
- [What's new in Community 4.5](/whats-new-4-5/)
- [Installation guide – INSTALL_COMBO](https://github.com/Neme77/centauri-carbon-2-community/blob/main/docs/INSTALL_COMBO.md)

:::caution[Carbon models only]
Centauri 2 and Centauri 2 L **without** Carbon are excluded.
:::

### Before updating

1. Confirm the model and upgrade path. **CC2L keeps its original ELEGOO touchscreen.** If you use the optional semi-original display style, restore the standard Community graphics first using the previous kit folder and receipt. If you used another recovery method or the installed base is uncertain, ask for a compatibility check.
2. Keep available backups on the PC: network settings, calibration, meshes, profiles and Control. A Control export covers only its own application data. Keep the RFID journal and the original .44 backup if present.
3. Stop if a write has an uncertain outcome, the attached Canvas is unrecognized or an operation remains pending.
4. Make sure the printer is idle and cool with heater targets at zero, and finish any ongoing Canvas operation or requested reboot.

### Installation procedure

1. Download the Combo package and verify its SHA-256:

   ```text
   04296720d6a2de16816f608b3443bdfa6c3e7281d56dd7cf95752a5db41d5f10
   ```

   ```powershell
   Get-FileHash -Algorithm SHA256 -LiteralPath ".\cc2_02.02.00.03_Community_4_5_Stable_Edition_Rev2_1_2_47.combo.zip.sig"
   ```

2. Copy the intact file to the root of a FAT32 USB drive and verify the copy. Do not extract or rename it.
3. Insert the USB drive and open on the touchscreen:

   **Settings → Check for updates → Offline Update**

4. Select the package and confirm once. Labels may vary; **Panel Update** accepts panel updates only. Stop if the file is missing or rejected.
5. Keep power and USB connected through the update and reboot. The first boot may take longer.

### After the update

Open `http://PRINTER-IP:8081` and check:

- CC2 Control reports version **1.2.47** (the version included in the Combo).
- Live telemetry, temperatures, network, calibration and Canvas (if attached) work.
- If temperatures are missing, the Canvas keeps flashing or Control remains pending, do not print, heat or retry – keep the messages and reports.

Then install the latest **CC2 Control 1.2.48** panel update – see [CC2 Control updates](#2-cc2-control-updates).

Normal Community 4.5 upgrades do not require a Canvas restore, and a normal firmware update does not require FEL or CC2 Assist. The CC2L keeps its ELEGOO display; the optional display kit is for classic CC2 only.

## 2. CC2 Control updates

**CC2 Control 1.2.48 is the latest panel update** for Community 4.5 Stable Edition Revision 2, which ships with CC2 Control 1.2.47. It updates only the web panel – the printer firmware, touchscreen, Canvas firmware and saved calibrations stay in place.

If you are still on an earlier Community Firmware base, install the **Community 4.5 Stable Edition Revision 2 Combo** first (USB Offline Update, section 1 above); the update bell then offers the 1.2.48 panel update. Private builds and same-version updates are excluded.

### Install from the bell (recommended)

1. Confirm **Community 4.5 Stable Edition Revision 2** with its public **CC2 Control 1.2.47**. Save a recent backup. Wait until the printer is cool and idle, heater targets are zero, live video is paused and no Canvas, recovery or update operation is pending.
2. Open **Settings → Updates** from the bell or choose **Check for updates**. Select **Download and verify**.
3. Once verification succeeds and Control shows **1.2.48**, select **Install verified update** once. Leave the printer powered and follow Control's prompts. Reopen Control and check the version. If verification or installation fails, stop and save the message without sharing your access code.

### Manual update

Download the matching `.cc2update` file for your model, verify its SHA-256, then open **CC2 Control → Settings → Updates**, use the manual upload option to select the file and run **Verify local package** before installing. Enter the LAN code only in Control.

| Printer | File | SHA-256 |
| --- | --- | --- |
| **Centauri Carbon 2** · classic | `CC2_Control_1.2.48_45SE_Panel_Update.cc2update` · [download](https://github.com/Neme77/centauri-carbon-2-community/releases/download/CC2-Control-1.2.48-45SE/CC2_Control_1.2.48_45SE_Panel_Update.cc2update) | `7ea5cdb2206aeee35e0b33237ddb567871f453fd409e6c0662c9ad3fda4f18a2` |
| **Centauri Carbon 2 L** · ST7102 | `CC2L_Control_1.2.48_45SE_Panel_Update.cc2update` · [download](https://github.com/Neme77/centauri-carbon-2-community/releases/download/CC2-Control-1.2.48-45SE/CC2L_Control_1.2.48_45SE_Panel_Update.cc2update) | `2905d38ca8389724f0b14b3bc46b654671c291511509c520decdd0c3e5a03c34` |

Release notes, checksums and source: [CC2 Control 1.2.48 · Panel Update](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2-Control-1.2.48-45SE).

### What changed in CC2 Control 1.2.48

- **Canvas** – Auto refill now shows an explicit **Off** when the printer reports it; missing data stays unreported. With **Match material only** enabled, Control waits up to 10 seconds for delayed slot data and explains skipped changes. It never retries an automatic load for the same runout.
- **Chamber light** – open **Settings → Integrations** and look for the lightbulb. Enable the card to see the timer and print actions, then save. The timer keeps the idle time already counted if MQTT reports arrive late and local checks still confirm idle.
- **Printer status** – if Control stays on **Initializing**, it can request a fresh MQTT status while the printer is in standby, even with the browser closed. This cannot clear an emergency stop or resume a print.
- **Spoolman** – linked spools use the explicit starting weight of the individual spool before the filament default. An estimate no longer overwrites saved capacity.
- **Prepare** – on the classic Community touchscreen, locked movement controls stay visible but dimmed during printing. They remain locked. The semi-original style and CC2L ST7102 graphics stay unchanged.
- **Russian** – shorter text keeps all 2,423 translation keys within the existing size limit.

:::caution[Compatibility warning]
Application-only packages are tied to specific firmware bases and printer models. Always install the package intended for your exact firmware version and model, and read its release notes before installing.
:::

:::caution[Do not interrupt]
Do not interrupt an update or power off the printer during installation.
:::

## 3. Optional extras for Community 4.5

### Semi-original display (classic CC2 only)

An optional kit that keeps the Community controls in the familiar ELEGOO Home layout. Install it from a PC **after** the Combo works and CC2 Control has been updated to 1.2.48. First confirm that the Community display works on the Stable Edition. The installer checks the printer software and Control build as well as the graphics.

- Extract the matching kit `CC2-SemiOriginal-Display-4.5-Rev2-1.2.47-1.2.48.zip` on the PC and read `README-FIRST.txt`; keep the folder and receipt for restoration.
- Run `Check.cmd` first. Use `Install.cmd` only after the check passes and you confirm the printer identity.
- `Restore.cmd` from the same folder returns to the Community style. On STOP, keep the report and halt.

[Semi-original display kit](https://github.com/Neme77/centauri-carbon-2-community/releases/download/CC2-Control-1.2.48-45SE/CC2-SemiOriginal-Display-4.5-Rev2-1.2.47-1.2.48.zip) · SHA-256: `6cf421dbaaebd40431e4be3467b474f45f3ab80d1a511ffd52a10960447c896d`

:::note[Already using the original Revision 2 kit on 1.2.47?]
Leave the semi-original style installed for the panel update. Keep the original kit folder, its `printer-stage.json` and the backup on the printer. To return to Community style after updating to 1.2.48, extract the new kit into a fresh folder, copy only `printer-stage.json` from the old kit into it and confirm the IP still belongs to the same printer. With the printer cool and idle, use **Restore.cmd only**. Never run Check or Install with the old receipt. Stop if the receipt or backup is missing.
:::

### CC2 Assist 7.5.0 (Windows, separate)

A separate maintenance tool for backups, archive cleanup, package and version checks and Canvas restore on Windows x64 (CC2 and CC2L). The current build of **7.5.0** recognises the public Revision 2 versions 1.2.47 and 1.2.48; its updated profiles check the exact files for each version, including the Canvas recovery module. Download `CC2-Assist-V7.5.0-Rev2-1.2.47-1.2.48-Windows-x64.zip` from the [CC2 Assist 7.5.0 release](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2-Assist-7.5.0-Rev2-1.2.48) – ZIP SHA-256 `9117f0cfca9ef5b33b34f16ea15a83f69d84509b4a344a38639335b75b16e4d5` – verify the ZIP, check the printer model and installed version before any maintenance operation, and keep reports private. You can install the 1.2.48 Panel Update without running Assist. See [CC2 Assist](/cc2-assist/).

### Clean C2.1 with SSH

An optional Community image that returns the printer to the ELEGOO interface and services via **Offline Update**, keeping SSH enabled. CC2 Control will be unavailable and user data may remain on disk. There are two separate images:

- **Classic CC2** – [CC2-Clean-C2.1-SSH](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2-Clean-C2.1-SSH), for base 02.02.00.03 only. Read the dedicated guide first.
- **CC2L (ST7102)** – [CC2L-Clean-C2.1-SSH](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2L-Clean-C2.1-SSH). The tested path starts from an earlier firmware base with the original Canvas firmware; ask for confirmation before using it from a different base, including the current Stable Edition.

**Before installing Clean, restore and verify the original Canvas firmware if you modified it.** Disabling RFID alone leaves the modified firmware in place.

## Canvas and returning to ELEGOO firmware

Normal Community 4.5 upgrades **do not** require a Canvas restore. Neither the host record nor successful tag reads establish which firmware is physically installed on the Canvas.

**Before reinstalling ELEGOO printer firmware, restore the original Canvas firmware if you modified it.** Disabling RFID alone leaves the modified firmware in place. In Control open **Settings → Integrations → Canvas firmware**, select the original Canvas firmware restore, follow the indicated restarts and wait for verification. Complete the printer startup file restore when offered; avoid rewriting an already original Canvas. If confirmation is missing, the state is uncertain or `rfid_channel_fault=true` appears, stop and retain the journal and backups.

CC2 Assist 7.5.0 can check the Canvas state and guide you through the original `.44` restore together with CC2 Control – see [CC2 Assist](/cc2-assist/).

## 4. Understanding the difference

| Package | Purpose | Installation method |
| --- | --- | --- |
| Community 4.5 Stable Edition Revision 2 Combo | Complete firmware incl. CC2 Control 1.2.47 | USB Offline Update |
| CC2 Control 1.2.48 panel update | Application-only panel update for Revision 2 | CC2 Control → Settings → Updates (bell or manual `.cc2update`) |
| CC2 Assist 7.5.0 | Windows maintenance, backup and Canvas restore tool (Control 1.2.47 and 1.2.48) | Runs on a PC |
| Clean C2.1 with SSH | Return to ELEGOO interface with SSH (classic CC2 or CC2L image) | USB Offline Update |
| Semi-original display | Optional display style (classic CC2 only) | PC kit: Check.cmd → Install.cmd |

## 5. If something goes wrong

If an update fails or the printer reports an unsupported installation state:

- Do not repeatedly reinstall packages or retry the same write.
- Do not delete migration records or component files.
- Keep the installation logs, reports and backups.
- Record the firmware version you started with, the exact package filename and the error message.

For assistance, open a support issue with the app version, board/printer model, final message and failed step:

[CC2 Community – GitHub Issues](https://github.com/Neme77/centauri-carbon-2-community/issues/new/choose)

Keep raw reports private: they can contain identity data, configuration and network information. Never publish your LAN access code, passwords or other credentials in a support request. Recovery does not repair hardware faults.

## Official resources

- [CC2 Community Firmware Repository](https://github.com/Neme77/centauri-carbon-2-community)
- [All Firmware Releases](https://github.com/Neme77/centauri-carbon-2-community/releases)
- [V4.5-Stable-Rev2-1.2.47 Release](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/V4.5-Stable-Rev2-1.2.47)
- [CC2 Control 1.2.48 panel update](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2-Control-1.2.48-45SE)
- [What's new in Community 4.5](/whats-new-4-5/)
- [First installation](/first-installation/)

## Related guides

- [First installation](/first-installation/)
- [What is Community Firmware?](/what-is-community-firmware/)
- [What's new in Community 4.5](/whats-new-4-5/)
- [Guides](/guides/)
- [Configuration & Access](/configuration-access/)
- [CC2 Assist](/cc2-assist/)
- [Troubleshooting](/troubleshooting/)
- [Frequently Asked Questions](/faq/)
