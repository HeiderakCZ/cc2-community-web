---
title: Frequently asked questions (FAQ)
description: Answers to common questions about the ELEGOO Centauri Carbon 2 Community Firmware, CC2 Control and supported integrations.
---

Find answers to common questions about the ELEGOO Centauri Carbon 2 Community Firmware, CC2 Control and supported integrations.

If you cannot find an answer here, visit the [Troubleshooting](/troubleshooting/) guide or ask the community for help.

## Firmware & installation

### What is CC2 Community Firmware?

CC2 Community Firmware is an independent community project for the ELEGOO Centauri Carbon 2. It extends the original printer software with additional local features, tools and integrations while aiming to preserve the original ELEGOO experience.

The project is maintained by Neme77 with contributions and testing from the community.

[GitHub repository](https://github.com/Neme77/centauri-carbon-2-community)

### Does Community Firmware replace the original ELEGOO firmware?

It builds on the original ELEGOO software platform rather than replacing the entire printer software stack. The project adds community-developed components while retaining important original printer services and functionality.

### Which Community Firmware release should I install?

The latest release is **Community 4.5 Stable Edition Revision 2** with **CC2 Control 1.2.47** on ELEGOO base `02.02.00.03` with SSH, delivered as one unified Combo for the classic CC2 and the CC2L (ST7102). It is a full firmware package installed from a USB drive through Offline Update – see [First installation](/first-installation/). The latest **CC2 Control 1.2.48** is a panel-only update for Revision 2 – see below.

### Is firmware installation the same as a CC2 Control update?

No. They are separate update procedures.

- **Community Firmware update** – updates the printer firmware package.
- **CC2 Control update** – updates the web control application.

Always use the package and instructions intended for your current installation.

### Can I install every update on any firmware version?

No. Update packages have specific compatibility requirements.

The latest firmware release is **Community 4.5 Stable Edition Revision 2** (includes CC2 Control 1.2.47). The full Combo can be installed directly over a compatible Community Firmware installation on either model; check the release notes and update guide for your base, especially if it is modified or unidentified.

Panel-only CC2 Control updates are tied to specific firmware bases, and the update bell in CC2 Control only offers packages compatible with your printer model and firmware base. The latest **CC2 Control 1.2.48** panel update is for Community 4.5 Stable Edition Revision 2 with its public CC2 Control 1.2.47. Always check the release notes and update guide before installing.

- [Community Firmware releases](https://github.com/Neme77/centauri-carbon-2-community/releases)
- [Managed updates guide](https://github.com/Neme77/centauri-carbon-2-community/blob/main/docs/MANAGED_UPDATES.md)

### Do I need to reinstall the complete firmware to update CC2 Control?

Not necessarily. A signed panel-only CC2 Control update (`.cc2update`) is installed from CC2 Control → Settings → Updates without replacing the complete firmware – the update bell in CC2 Control announces compatible releases. The latest **CC2 Control 1.2.48** is exactly that: a panel-only update for Community 4.5 Stable Edition Revision 2, which ships with CC2 Control 1.2.47. Follow the dedicated update instructions and the package compatibility notes.

### How do I install CC2 Control 1.2.48?

On Community 4.5 Stable Edition Revision 2 with its public CC2 Control 1.2.47, open the bell in CC2 Control or **Settings → Updates**, choose **Download and verify**, then select **Install verified update** once Control shows 1.2.48. You can also download the matching `.cc2update` file for classic CC2 or CC2L from the release page and use **Verify local package**. The update changes only the web panel. Step-by-step guide: [Updating firmware](/updating-firmware/#2-cc2-control-updates).

## CC2 Control & network access

### What is CC2 Control?

CC2 Control is a local web interface developed specifically for the Community Firmware project.

It provides printer monitoring, print management, calibration tools, filament management, settings, diagnostics and supported integrations.

It complements the original touchscreen rather than replacing it.

### How do I open CC2 Control?

Connect your computer or mobile device to the same accessible network as the printer and open `http://PRINTER-IP:8081`. Replace `PRINTER-IP` with the printer's current IP address.

For connection and access instructions, see [Configuration & access](/configuration-access/).

### Is the printer LAN access code the same as the SSH password?

No. They are different credentials used for different purposes.

The LAN access code is used by supported local applications and printer access workflows. SSH credentials are used for authorised shell access.

Never publish either credential in a public support request.

### What are the default SSH login details?

The default SSH login for Community Firmware is username **`root`** with password **`MTY4ODE2`**. The SSH password is not the same as the LAN access code. If you have changed the password on your printer, use your own. Never expose the SSH service directly to the public internet.

### Can I access the printer remotely over the internet?

The standard CC2 Control interface is intended for local network access. Remote access requires a separately configured and secured network solution.

:::caution[Keep the printer on your local network]
Do not expose the printer's web interface or SSH service directly to the public internet.
:::

### Can I protect CC2 Control with a password?

Yes. CC2 Control offers optional password protection for the panel over HTTPS. Configure the certificate before enabling protection. This setting is independent of SSH and does not replace a secure remote-access solution.

## Printing & print queue

### Can I manage G-code files through CC2 Control?

Yes. CC2 Control provides local G-code file management, including internal and USB storage workflows, file previews, uploads and print preparation.

Available actions depend on the printer state and the selected file.

### Does the print queue continue automatically?

Normal queue continuation waits for the operator.

Automatic continuation is an explicit option intended for suitable workflows, such as a self-clearing build plate. It is not enabled by default.

### Does a queued print depend on a physical Canvas slot?

A queued job is associated with its filament material and colour, not permanently with a physical slot number.

When a job starts, CC2 Control checks the current Canvas information. If the required filament is not available in the printer, the job waits until the filament is loaded or the job is assigned another available filament.

### Can I exclude a failed object from a multi-object print?

Object exclusion is available for supported labelled multi-object G-code files.

The print data must contain the information required for object exclusion. Enable object labelling in OrcaSlicer when preparing files for this workflow.

## Canvas, filaments & Spoolman

### Can I print using an external spool?

Yes. CC2 Control supports external-spool workflows, including TPU printing.

The external spool is managed separately from the four internal Canvas slots.

### Does CC2 Control support Spoolman?

Yes. CC2 Control provides an optional connection between its local spool inventory and a self-hosted Spoolman server on the LAN.

Spoolman acts as the inventory source of truth for spools linked to it. The integration also handles spool usage and synchronisation workflows.

For setup and configuration, see [Canvas & filament management](/canvas-filament-management/).

### Does the RFID reader support every filament brand?

No universal compatibility is guaranteed.

The optional open RFID functionality supports reviewed tag layouts, but tested tag families do not prove compatibility with every manufacturer or tag format.

RFID activation is optional and requires following the documented activation and validation workflow. The original Canvas firmware can be restored using the supported procedure.

:::caution[Experimental RFID functionality]
Do not activate experimental RFID functionality unless you understand the process and its restoration requirements.
:::

### Does reading an RFID tag automatically mean filament is loaded?

No. RFID identification and physical filament presence are separate.

A tag can provide information such as material, colour and temperature limits, but it does not prove that the corresponding filament is physically loaded in the selected slot.

## Bed levelling & calibration

### What calibration tools are available?

Depending on the installed version and printer state, CC2 Control provides tools such as:

- Stored bed mesh visualisation.
- Build plate profiles and Side A/B selection.
- Four-screw bed levelling assistance.
- Nozzle profiles and Z correction.
- PID calibration.
- Pressure Advance.
- Input Shaper.

See [Bed levelling & calibration](/bed-levelling-calibration/) for details.

### Does the 3D bed mesh replace four-screw levelling?

No. They are different tools.

The stored bed mesh represents measured bed surface variation. Four-screw levelling assistance helps adjust the mechanical bed position at the screw locations.

One does not automatically replace the other.

## Camera & integrations

### Why is the camera image paused or frozen?

First check whether another CC2 Control tab, device or pop-out window owns the camera stream.

Use **Watch here** when available and close unused viewers.

A paused view or ownership message does not necessarily mean the camera service has failed.

For further checks, see [Camera diagnostics](https://github.com/Neme77/centauri-carbon-2-community/blob/main/docs/CAMERA_DIAGNOSTICS.md) and the [Troubleshooting](/troubleshooting/) page.

### Does CC2 Community Firmware support OrcaSlicer?

CC2 Control provides an OrcaSlicer Device integration for supported local printer workflows.

Use the documented connection and authentication settings for your installed firmware version.

### Can I connect USB Ethernet to the printer?

USB Ethernet support depends on the adapter and its hardware revision.

The documented qualified profile includes the TP-Link UE300 with Realtek RTL8153, USB ID `0bda:8153` and revision `31fd`.

Other adapters or revisions should not be assumed compatible just because they use the same chipset.

See [Connections documentation](https://github.com/Neme77/centauri-carbon-2-community/blob/main/docs/CONNECTIONS.md).

## Getting help

### Where can I report a bug or ask for help?

You can use the project's GitHub issue tracker or join the community Discord.

When reporting a problem, include your printer model, firmware version, CC2 Control version, the steps that reproduce the issue and any relevant error messages.

:::danger[Never publish credentials or raw diagnostics]
Never publish passwords, LAN access codes, API tokens or unreviewed diagnostic exports.
:::

- [GitHub Issues](https://github.com/Neme77/centauri-carbon-2-community/issues)
- [Discord community](https://discord.gg/FGfCaFpm38)
- [Troubleshooting guide](/troubleshooting/)
