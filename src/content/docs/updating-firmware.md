---
title: Updating firmware
description: How to update CC2 Community Firmware to Community 4.5 Stable Edition Revision 2 (CC2 Control 1.2.47), install compatible CC2 Control panel updates and use the optional extras.
---

This guide explains how to update an existing CC2 Community Firmware installation on the **ELEGOO Centauri Carbon 2** and **Centauri Carbon 2 L**. The latest release is **Community 4.5 Stable Edition Revision 2** (ELEGOO `02.02.00.03` with SSH, includes CC2 Control 1.2.47). The previous release is **Community 4.5 Stable Edition 1.2.46** (includes CC2 Control 1.2.46); Community 4.5 RC R4.26 (Control 1.2.37) and Community 4.4.4 remain available on GitHub.

There are two different types of updates:

1. **Firmware update** – updates the complete Community Firmware installation, including CC2 Control, through the printer's **Offline Update**.
2. **CC2 Control update** – updates the web control application separately where a release offers an application-only package.

:::caution[Check first]
Always check which update applies to your current installation before downloading anything.
:::

## 1. Updating to Community 4.5 Stable Edition Revision 2

The current release is:

**Community 4.5 Stable Edition Revision 2 · CC2 Control 1.2.47 · ELEGOO 02.02.00.03 · SSH**

**Upgrade path:** you can install this Combo directly over **Community 4.5 RC R4.26**, **Stable 1.2.45** and **Stable 1.2.46** on either model, and over other compatible Community or Clean SSH bases. Ask for a compatibility check before upgrading a customized or unidentified base. Even with the 1.2.47 trial panel you need this full Combo for the ElegooSlicer change – skip Clean and any intermediate Panel Update.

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

- CC2 Control reports version **1.2.47**.
- Live telemetry, temperatures, network, calibration and Canvas (if attached) work.
- If temperatures are missing, the Canvas keeps flashing or Control remains pending, do not print, heat or retry – keep the messages and reports.

Normal Community 4.5 upgrades do not require a Canvas restore, and a normal firmware update does not require FEL or CC2 Assist. The CC2L keeps its ELEGOO display; the optional Revision 2 display kit is for classic CC2 only.

## 2. CC2 Control updates

**CC2 Control 1.2.47 is included in Community 4.5 Stable Edition Revision 2** – no separate application update is needed after installing the Combo.

CC2 Control includes an update catalogue and a bell that announces compatible Control updates for your printer model and firmware base. You decide when to download, verify and install them. Where a release offers an application-only package, it is installed without replacing the complete firmware:

1. Confirm that your printer runs a supported firmware installation.
2. Download the signed `.cc2update` package and its SHA-256 checksum from the official release.
3. Open CC2 Control → **Settings → Updates**.
4. Upload the package or use the update notification.
5. Follow the on-screen instructions and allow the update to finish.

:::caution[Compatibility warning]
Application-only packages are tied to specific firmware bases. For example, **CC2 Control 1.2.40** was a panel-only update for Community 4.5 RC R4.26 (from its original Control 1.2.37), and **CC2 Control 1.2.30** targets Community 4.4.4 Universal 07 and 07 HU – not an older 4.4.3 base. Always install the package intended for your exact firmware version.
:::

:::danger[Withdrawn release: CC2 Control 1.2.31]
The CC2 Control 1.2.31 update was withdrawn by the project. Do not install or retry it, and keep existing reports and backups.
:::

:::caution[Do not interrupt]
Do not interrupt an update or power off the printer during installation.
:::

## 3. Optional extras for Community 4.5

### Semi-original display (classic CC2 only)

An optional kit that keeps the Community controls in the familiar ELEGOO Home layout. Install it from a PC **after** the Combo works and first confirm that the Community display works on the Stable Edition. The installer checks the printer software and Control build as well as the graphics.

- Extract the matching Revision 2 kit `CC2-SemiOriginal-Display-4.5-Stable-Rev2-1.2.47.zip` on the PC and read `README-FIRST.txt`; keep the folder and receipt for restoration.
- Run `Check.cmd` first. Use `Install.cmd` only after the check passes and you confirm the printer identity.
- `Restore.cmd` from the same folder returns to the Community style. On STOP, keep the report and halt.

[Semi-original display kit](https://github.com/Neme77/centauri-carbon-2-community/releases/download/V4.5-Stable-Rev2-1.2.47/CC2-SemiOriginal-Display-4.5-Stable-Rev2-1.2.47.zip) · SHA-256: `a2f6ce3c27b50c4a8ebfe4f1230c26a59e7f56d32be900638247329b64af5292`

### CC2 Assist 7.5.0 Rev2 (Windows, separate)

A separate maintenance tool for backups, archive cleanup, package and version checks and Canvas restore on Windows x64 (CC2 and CC2L). Use the **Rev2** build for the Revision 2 Combo with CC2 Control 1.2.47 – the executable still shows 7.5.0, so tell builds apart by checksum. Download `CC2-Assist-V7.5.0-Rev2-1.2.47-Windows-x64.zip` from the [CC2 Assist 7.5.0 Rev2 release](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2-Assist-7.5.0-Rev2), verify the ZIP and the extracted executable, and keep reports private. See [CC2 Assist](/cc2-assist/).

### Clean C2.1 with SSH

An optional Community image that returns the printer to the ELEGOO interface and services via **Offline Update**, keeping SSH enabled. CC2 Control will be unavailable and user data may remain on disk. There are two separate images:

- **Classic CC2** – [CC2-Clean-C2.1-SSH](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2-Clean-C2.1-SSH), for base 02.02.00.03 only. Read the dedicated guide first.
- **CC2L (ST7102)** – [CC2L-Clean-C2.1-SSH](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2L-Clean-C2.1-SSH). The tested path starts from R4.24 L7 with the original Canvas firmware; ask for confirmation before using it from a different base, including both Stable editions.

**Before installing Clean, restore and verify the original Canvas firmware if you modified it.** Disabling RFID alone leaves the modified firmware in place.

## Canvas and returning to ELEGOO firmware

Normal Community 4.5 upgrades **do not** require a Canvas restore. Neither the host record nor successful tag reads establish which firmware is physically installed on the Canvas.

**Before reinstalling ELEGOO printer firmware, restore the original Canvas firmware if you modified it.** Disabling RFID alone leaves the modified firmware in place. In Control open **Settings → Integrations → Canvas firmware**, select the original Canvas firmware restore, follow the indicated restarts and wait for verification. Complete the printer startup file restore when offered; avoid rewriting an already original Canvas. If confirmation is missing, the state is uncertain or `rfid_channel_fault=true` appears, stop and retain the journal and backups.

CC2 Assist 7.5.0 Rev2 can check the Canvas state and guide you through the original `.44` restore together with CC2 Control – see [CC2 Assist](/cc2-assist/).

## 4. Understanding the difference

| Package | Purpose | Installation method |
| --- | --- | --- |
| Community 4.5 Stable Edition Revision 2 Combo | Complete firmware incl. CC2 Control 1.2.47 | USB Offline Update |
| CC2 Control panel update (where offered) | Application-only update for a compatible firmware base | CC2 Control → Settings → Updates |
| CC2 Assist 7.5.0 Rev2 | Windows maintenance, backup and Canvas restore tool | Runs on a PC |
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
