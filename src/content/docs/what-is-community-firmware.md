---
title: What is Community Firmware?
description: An introduction to CC2 Community Firmware for the ELEGOO Centauri Carbon 2 and Centauri Carbon 2 L, what it includes, and which version to install.
---

**CC2 Community Firmware** is an independent community project for the ELEGOO Centauri Carbon 2 and Centauri Carbon 2 L. It extends the original printer software with additional local features, tools and integrations while aiming to preserve the original ELEGOO experience.

The project is maintained by **Neme77** with contributions and testing from the community. It is not affiliated with ELEGOO. Rather than replacing the entire printer software stack, it builds on the original ELEGOO software platform, adds community-developed components and keeps important original printer services and functionality.

:::note[Current release]
**Community 4.5 Stable Edition Revision 2** includes **CC2 Control 1.2.47** on ELEGOO base `02.02.00.03` with SSH. It is delivered as one unified Combo for the classic CC2 and the CC2L (ST7102). See [What's new in Community 4.5](/whats-new-4-5/).
:::

## Community Firmware vs CC2 Control

Two terms appear throughout this documentation, and they are not interchangeable:

| | Community Firmware | CC2 Control |
| --- | --- | --- |
| **What it is** | Complete printer firmware package: ELEGOO base, touchscreen interface, CC2 Control and SSH | Local web interface for the printer, opened in a browser |
| **Where you use it** | On the printer touchscreen | At `http://PRINTER-IP:8081` |
| **How it is installed** | USB drive via **Settings → Check for updates → Offline Update** | CC2 Control → **Settings → Updates** |
| **What an update changes** | The complete firmware environment, including the version of CC2 Control it ships with | Only the web interface; firmware, touchscreen, Canvas firmware and saved calibrations stay in place |

- **Community Firmware is the complete package.** Installing it updates the firmware environment as a whole and includes CC2 Control, so no separate application update is needed afterwards.
- **CC2 Control is not firmware.** It is a local web application that runs on the printer and complements the original touchscreen rather than replacing it. It provides printer monitoring, print management, calibration tools, filament management, settings, diagnostics and supported integrations.
- **Updates are separate procedures.** A firmware update runs from the touchscreen through Offline Update. A CC2 Control panel update is installed from inside CC2 Control itself. Always check which update applies to your installation before downloading anything.

:::tip[Open CC2 Control]
Connect your computer or phone to the same network as the printer and open `http://PRINTER-IP:8081` using the printer's current IP address. See [Configuration & Access](/configuration-access/) for details.
:::

## What you get

Community Firmware adds capabilities across several areas:

- **Interface and appearance** – an enhanced touchscreen interface, plus browser themes and the Appearance studio in CC2 Control, with custom palettes, layouts, widgets, profiles and JSON import/export. Appearance preferences are shared between supported browsers.
- **Calibration tools** – Bed Mesh visualisation, saved build-plate profiles, Side A / Side B plate management, four-screw bed alignment, nozzle profiles and corrections, and a Calibrations hub that brings together Input Shaper, hotend and bed PID, load cell tools and Rotation Distance. Some tools have specific hardware, firmware or configuration requirements.
- **Filament and Canvas** – Canvas filament slot information, external spool workflows, TPU printing without disconnecting Canvas, a local spool inventory, optional Spoolman integration and reviewed RFID assignment and restoration workflows. Some features are optional or experimental.
- **Network and access** – local SSH access, LAN access to CC2 Control, Wi-Fi connection management, optional qualified USB Ethernet support, trusted hostnames, optional HTTPS password protection for the panel, network diagnostics and local camera and web-control services. USB Ethernet is limited to explicitly qualified hardware profiles.
- **Integrations** – optional Home Assistant MQTT Discovery (four read-only sensors), OctoEverywhere access to CC2 Control and support for selected accessories such as BTT Panda Breath.
- **Updates and compatibility** – complete firmware installations are kept separate from CC2 Control application updates, with compatibility checks, an update bell for compatible Control releases and managed application updates.

See [Bed Levelling & Calibration](/bed-levelling-calibration/), [Canvas & Filament Management](/canvas-filament-management/), [Advanced Tools & Integrations](/advanced-tools-integrations/) and [Configuration & Access](/configuration-access/) for details.

## Is my printer supported?

Community Firmware is made for these printers:

- **ELEGOO Centauri Carbon 2** (classic CC2)
- **ELEGOO Centauri Carbon 2 L** (ST7102 display)

The current Community 4.5 release is for **Carbon models only**. Centauri 2 and Centauri 2 L printers **without** the Carbon label are excluded. For any other printer, check the release notes before downloading anything.

## Which version should I install?

All downloads are published on [GitHub Releases](https://github.com/Neme77/centauri-carbon-2-community/releases).

| Release | ELEGOO base | CC2 Control included | Notes |
| --- | --- | --- | --- |
| **Community 4.5 Stable Edition Revision 2** – latest release | `02.02.00.03` with SSH | 1.2.47 | One unified Combo for classic CC2 and CC2L |
| **Community 4.5 Stable Edition 1.2.46** – previous release | `02.02.00.03` with SSH | 1.2.46 | Previous release |

Older releases: Community 4.5 RC R4.26 (CC2 Control 1.2.37, ELEGOO `02.02.00.03`) and Community 4.4.4 (CC2 Control 1.2.29, ELEGOO `02.01.01.13`) remain available on GitHub.

- **New to Community Firmware?** Follow [First installation](/first-installation/) to install Community 4.5 Stable Edition Revision 2.
- **Already running Community Firmware?** Follow [Updating firmware](/updating-firmware/). You can upgrade directly from Community 4.5 RC R4.26 or Stable 1.2.45 / 1.2.46 to Revision 2; check the upgrade path for other bases first.
- **Only want a newer web interface?** Where offered, a signed CC2 Control panel update (`.cc2update`) is installed from CC2 Control → **Settings → Updates**. It changes only the web panel and must match your installed Community Firmware version. **CC2 Control 1.2.47 is included in the Revision 2 Combo**, so no separate panel update is needed after installing it; compatible future panel updates are announced by the update bell in CC2 Control.

:::note[Latest release]
Community 4.5 Stable Edition Revision 2 is the latest Community Firmware release. Read the release notes and [What's new in Community 4.5](/whats-new-4-5/) before installing. Optional extras such as the semi-original display kit are only for the classic CC2.
:::

## Before you install

- **This is an independent community project.** It is not an official ELEGOO release, and you install it at your own responsibility. Recovery tools can help with software problems but do not repair hardware faults.
- **Back up first.** Keep copies of your network settings, calibration, meshes, profiles, a CC2 Control export, the RFID journal and any original backups you already have. A CC2 Control export covers only its own application data.
- **Read the guide for your situation.** Use [First installation](/first-installation/) if you are coming from original ELEGOO firmware, or [Updating firmware](/updating-firmware/) if Community Firmware is already installed.
- **Check the compatibility notes.** Update packages are tied to specific Community Firmware versions. For example, the CC2 Control 1.2.40 panel update was for Community 4.5 RC R4.26, and CC2 Control 1.2.30 targets Community 4.4.4 Universal 07 and 07 HU – not an older 4.4.3 base.

## Next steps

- [First installation](/first-installation/) – install Community Firmware on your printer.
- [Updating firmware](/updating-firmware/) – update an existing installation and install CC2 Control panel updates.
- [What's new in Community 4.5](/whats-new-4-5/) – release highlights.
- [Guides](/guides/) – all guides in one place.

Task guides:

- [Print Management](/print-management/)
- [Bed Levelling & Calibration](/bed-levelling-calibration/)
- [Canvas & Filament Management](/canvas-filament-management/)
- [Advanced Tools & Integrations](/advanced-tools-integrations/)
- [Configuration & Access](/configuration-access/)
- [CC2 Assist](/cc2-assist/)
- [Troubleshooting](/troubleshooting/)
- [FAQ](/faq/)
