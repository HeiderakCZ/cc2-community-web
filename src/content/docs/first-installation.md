---
title: First installation
description: How to install CC2 Community Firmware 4.5 Stable Edition Revision 2 (CC2 Control 1.2.47) on the ELEGOO Centauri Carbon 2 or Centauri Carbon 2 L.
---

This guide explains how to install **CC2 Community Firmware 4.5 Stable Edition Revision 2** on the **ELEGOO Centauri Carbon 2** or **Centauri Carbon 2 L** (ST7102 display).

The unified Combo package is based on ELEGOO firmware **02.02.00.03** with **SSH** and includes **CC2 Control 1.2.47**. One download carries two individually signed images and the updater selects the right one for your printer: the classic CC2 gets the Community touchscreen, the CC2L keeps the original ELEGOO interface. After the install, update CC2 Control to the latest **1.2.48** panel update from the bell in CC2 Control → **Settings → Updates**.

<dl class="cc2-meta">
  <div><dt>Version</dt><dd>Community 4.5 Stable Edition Rev2</dd></div>
  <div><dt>Applies to</dt><dd>CC2 and CC2 L (Carbon)</dd></div>
  <div><dt>Base</dt><dd>ELEGOO 02.02.00.03 + SSH</dd></div>
  <div><dt>You need</dt><dd>USB drive (FAT32) and a PC</dd></div>
</dl>

:::note[Who is this guide for]
This guide covers a **first installation from original ELEGOO firmware**. If Community firmware is already installed, follow the [Updating firmware](../updating-firmware/) guide instead.
:::

:::note[Carbon models only]
Centauri 2 and Centauri 2 L **without** the Carbon label are excluded.
:::

## 1. Download the firmware

Download the unified Combo firmware package from the official GitHub release:

```text
cc2_02.02.00.03_Community_4_5_Stable_Edition_Rev2_1_2_47.combo.zip.sig
```

- [Community 4.5 Stable Edition Revision 2 release](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/V4.5-Stable-Rev2-1.2.47)
- [All Community Firmware releases](https://github.com/Neme77/centauri-carbon-2-community/releases)
- [What's new in Community 4.5](../whats-new-4-5/)
- [Installation guide – INSTALL_COMBO](https://github.com/Neme77/centauri-carbon-2-community/blob/main/docs/INSTALL_COMBO.md)

This is the complete firmware package for both Carbon models.

:::danger[Do not download]
The source code ZIP, the optional display kit or a CC2 Control-only update – if you follow this guide.
:::

## 2. Verify the SHA-256 checksum

Before installation, verify that the downloaded file matches the official checksum:

```text
04296720d6a2de16816f608b3443bdfa6c3e7281d56dd7cf95752a5db41d5f10
```

### Windows (PowerShell)

Open PowerShell in the folder containing the downloaded firmware and run:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath ".\cc2_02.02.00.03_Community_4_5_Stable_Edition_Rev2_1_2_47.combo.zip.sig"
```

Compare the displayed hash with the expected SHA-256 above.

:::caution[Hashes do not match?]
**Do not install the file.** Download it again and verify it once more.
:::

## 3. Prepare the USB drive

1. Use a FAT32 USB drive readable by the printer.
2. Copy the downloaded `.combo.zip.sig` file directly into the USB drive's root directory.
3. Keep the original filename and file extension, then verify the copy.

:::danger[Do not do any of the following]
- Extract the archive.
- Rename it to `update.bin`.
- Copy only the files inside the archive.
- Modify the downloaded package.
:::

## 4. Install Community firmware

### Before you start

- Confirm the model and upgrade path. **CC2L keeps its original ELEGOO touchscreen.**
- Even with the 1.2.47 trial panel you need this full Combo for the ElegooSlicer change.
- If you use the optional semi-original display style, restore the standard Community graphics first using the previous kit folder and receipt. If you used another recovery method or the installed base is uncertain, ask for a compatibility check.
- Make sure the printer is idle and cool with heater targets at zero, and no print is running.
- Finish any ongoing Canvas operation and any requested reboot. Stop if the attached Canvas is unrecognized.
- Keep available backups on the PC: network settings, calibration, meshes, profiles and Control. A Control export covers only its own application data. Keep the RFID journal and the original .44 backup if present.
- Keep the printer connected to power.

### Installation procedure

1. Insert the USB drive into the printer.
2. On the printer display, open **Settings → Check for updates → Offline Update**. Labels may vary.
3. Select the downloaded `.combo.zip.sig` package.
4. Confirm the installation once.
5. Wait until the installation and automatic reboot are complete. The first boot may take longer.

:::caution[Do not remove the USB drive or interrupt the installation]
Keep the printer connected to power and the USB drive connected until the update and reboot finish. **Panel Update** accepts panel packages only. Stop if the file is missing or rejected.
:::

## 5. Verify the installation

After the printer has restarted:

- The printer starts normally.
- The firmware base version is `02.02.00.03` and SSH is available.
- CC2 Control reports version **1.2.47** (the version included in the Combo) – open `http://PRINTER-IP:8081`. Then install the latest **CC2 Control 1.2.48** panel update from the bell in **Settings → Updates**.
- Live telemetry, temperatures, network, calibration and Canvas (if attached) work.
- Your saved settings and data are still present.

:::caution[Temperatures missing, Canvas flashing or Control pending?]
Avoid printing, heating or retrying. Keep the messages and reports and ask for help on [Discord](https://discord.gg/FGfCaFpm38).
:::

## 6. Important notes

- A factory reset is not required.
- A normal Community 4.5 installation needs only the USB drive: no FEL, no XFEL and no CC2 Assist.
- The optional **semi-original display** kit (classic CC2 only) is installed from a PC **after** the Combo works and CC2 Control has been updated: use the matching kit `CC2-SemiOriginal-Display-4.5-Rev2-1.2.47-1.2.48.zip`, extract it, read `README-FIRST.txt`, run `Check.cmd`, then `Install.cmd` only if the check passes; `Restore.cmd` returns to the Community style. The installer checks the printer software and Control build as well as the graphics.
- **Canvas:** a normal Community 4.5 upgrade does not require a Canvas restore. **Before reinstalling ELEGOO printer firmware, restore the original Canvas firmware if you modified it** – disabling RFID alone is not enough. Open **Settings → Integrations → Canvas firmware** in Control and complete the restore.
- **Clean C2.1 with SSH** is a separate optional Community image that returns the printer to the ELEGOO interface and services via **Offline Update**, keeping SSH. There is a release for **classic CC2** and a separate release for **CC2L (ST7102)** – the tested CC2L path starts from an earlier firmware base with the original Canvas firmware; ask for confirmation before using it from a different base. CC2 Control will be unavailable and user data may remain on disk. Read the dedicated guide first.
- Validation: both signed images were read back on a PC; startup, RFID and local ElegooSlicer uploads were verified on classic CC2 and startup was confirmed on CC2L ST7102 with the Revision 2 build. The new CC2 Assist and display packages were checked offline.

### Existing Community Firmware installations

For upgrades from an existing Community installation, consult the [Updating firmware](../updating-firmware/) guide before proceeding.

## What's next?

- [What's new in Community 4.5](../whats-new-4-5/) – Revision 2 and Stable Edition news, plus Appearance studio, Simple Screw Tilt, printing, camera and calibration improvements.
- [Updating firmware](../updating-firmware/) – update procedure, CC2 Control 1.2.48 panel update, optional display kit, CC2 Assist 7.5.0 and Clean C2.1.
- [CC2 Assist](../cc2-assist/) – backups, cleanup and recovery on Windows.

## Official resources

- [CC2 Community Firmware – GitHub Repository](https://github.com/Neme77/centauri-carbon-2-community)
- [Community Firmware Releases](https://github.com/Neme77/centauri-carbon-2-community/releases)
- [V4.5-Stable-Rev2-1.2.47 Release](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/V4.5-Stable-Rev2-1.2.47)
