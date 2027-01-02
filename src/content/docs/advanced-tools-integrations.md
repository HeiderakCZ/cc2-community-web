---
title: Advanced tools & integrations
description: Protect and control the printer with the CC2 Control dashboard, Expert Console, thermal and camera tools, network settings, OrcaSlicer integration and optional accessories.
---

CC2 Control provides additional tools for monitoring, controlling and integrating the ELEGOO Centauri Carbon 2. Beyond everyday print management and calibration, the interface includes protected printer controls, thermal management, network configuration, camera access, diagnostics and support for selected external accessories. Some features are hardware-dependent or require explicit activation.

## Dashboard & printer controls

The Dashboard provides an overview of the printer's current operating state.

### Live printer information

The Dashboard can display:

- Current printer state.
- Active print and progress.
- Nozzle and bed temperatures.
- Temperature history.
- Fan speeds.
- Current printer position.
- Hardware state.
- Memory usage.
- System uptime.
- System load.
- MQTT connection status.
- Live camera view.

This lets you monitor the printer without switching between multiple applications.

### Protected controls

CC2 Control provides access to selected printer operations, including:

- Homing and manual movement.
- Live Z offset adjustment.
- Temperature targets.
- Fan targets.
- Print pause, resume and cancel.
- Printer light control.
- Print speed adjustment.
- Extrusion flow adjustment.
- Manual extrusion.
- Motor controls.
- Heater controls.

The interface checks the printer state before sending protected operations. Actions that are not appropriate while the printer is busy are rejected.

### Quick actions

The Dashboard includes a dedicated Quick Actions section with:

- **Home All** – home the printer axes.
- **All Heaters Off** – switch off heater targets.
- **Fans Off** – switch off supported fans.
- **Motors Off** – release the printer motors.

### Emergency stop

A global Emergency Stop is available from every CC2 Control page. To prevent accidental activation, it requires a deliberate one-second press and hold. Use it only when an immediate stop is necessary.

## Expert console

The Expert Console provides controlled access to advanced G-code commands. It is intended for experienced users who understand the printer's movement system and Klipper command behaviour.

### Access protection

The console uses an explicit unlock and confirmation workflow. It is blocked while the printer is printing.

### Command safeguards

CC2 Control applies additional restrictions before sending commands:

- `G28` is permitted before homing.
- `G0` and `G1` movement commands are rejected until X, Y and Z have been homed.
- `G90` and `G91` movement modes are tracked.
- Movement bounds are checked.
- Low-level movement and stepper-bypass commands are blocked.

Klipper remains the final authority for command execution.

:::danger[Safety warning]
Expert commands can move hardware, heat components or damage the printer. Review every command carefully before sending it.
:::

## Thermal management & fans

CC2 Control provides access to supported temperature and fan controls.

### Heater controls

The interface provides manual temperature targets for supported printer heaters. Depending on the connected hardware and firmware configuration, these can include:

- Nozzle temperature.
- Bed temperature.
- Chamber heating.

Manual nozzle targets and preheat profiles on the supported Centauri Carbon 2 firmware family accept temperatures up to 350 °C. This is a command/input limit and does not change the heater's native safety limits or thermal shutdown protections.

### Chamber heating & filament drying

Where supported by the installed hardware and integrations, CC2 Control can expose chamber heating and filament-drying controls. The available controls depend on the connected accessories and their configuration.

### Fan controls

The interface provides controls for supported native fans. Depending on the configuration, additional options can include:

- Part cooling.
- Auxiliary cooling.
- Chamber fan.
- EXHAUST minimum speed.
- EXHAUST flap controls.

### Pressure advance

CC2 Control also provides live runtime Pressure Advance controls alongside speed and flow adjustments. These allow experienced users to adjust supported print-motion parameters without relying exclusively on slicer-side configuration.

## Camera & live monitoring

CC2 Control integrates the printer's local camera stream into the web interface. The camera can be used from the Dashboard and Job views.

### Floating camera player

The floating camera mini player keeps the live view available while you navigate other CC2 Control pages.

### Camera ownership

Only one CC2 Control viewer owns the live stream at a time. Opening the camera in another CC2 Control tab, device or pop-out window transfers ownership when the previous page next checks printer state. The **Watch here** action can explicitly take camera ownership back.

If an ownership request fails, streaming remains stopped rather than opening another competing viewer. Direct ELEGOO camera clients remain independent of this CC2 Control ownership mechanism.

### Camera troubleshooting

If the camera image freezes, first check whether another CC2 Control tab or device owns the stream. A frozen image does not necessarily mean the entire printer has stopped responding.

Use the project's read-only [Camera Diagnostics](https://github.com/Neme77/centauri-carbon-2-community/blob/main/docs/CAMERA_DIAGNOSTICS.md) guide before restarting processes or changing printer/network settings.

## Network connections

CC2 Control includes network configuration features for supported Community Firmware installations. Open **Settings → Connections**.

### Wi-Fi profiles

Available network controls include:

- Saved Wi-Fi profiles.
- Wi-Fi connection selection.
- Interface enable/disable controls.
- DHCP configuration.
- Static IP configuration.

Wi-Fi remains available without a USB Ethernet adapter.

### USB Ethernet

Selected USB Ethernet adapters can be enabled through the network configuration interface. Hardware compatibility is qualified by the project: sharing the same chipset does not automatically mean every adapter, USB ID or hardware revision is supported.

The project has documented qualification for the TP-Link UE300 using the Realtek RTL8153 controller and USB revision 31fd. Other adapters or revisions must not be assumed compatible without validation.

### Connection confirmation & recovery

When changing the active network connection, CC2 Control provides a confirmation workflow:

1. Select the desired network interface.
2. Apply the connection settings.
3. Open CC2 Control through the selected address.
4. Select **Keep this connection** to confirm the change.

If the change is not confirmed, the previous connection is restored. Confirmed selections persist across printer restarts.

:::caution[Keep a working connection]
Do not disable the only enabled network interface. Make sure the new connection works before confirming it.
:::

## OrcaSlicer device integration

CC2 Control can be opened directly inside OrcaSlicer's Device tab, giving access to the local printer interface without opening a separate browser window.

### Available features

The integrated Device view supports:

- Dashboard and printer status.
- Printer controls.
- File uploads.
- Print preparation.
- Print workflow.
- Canvas filament selection.
- Spool selection popups where supported.

### File uploads

OrcaSlicer uploads are protected against accidental overwriting. When a file with the same name already exists, CC2 Control creates an alternative filename, for example:

- `model.gcode`
- `model (1).gcode`
- `model (2).gcode`

The upload workflow can then continue using the newly uploaded file.

### Canvas filament synchronisation

CC2 Control provides optional support for OrcaSlicer's filament synchronisation workflow. The integration uses read-only local endpoints on port 8081 to expose information from the cached Canvas state, including:

- Canvas tray ID.
- Filament material.
- Filament colour.
- Maximum nozzle temperature.

This allows supported OrcaSlicer workflows to use information reported by Canvas.

## External accessories & integrations

CC2 Control provides optional integration support for selected external accessories.

### BTT Panda Breath

The project includes a limited local compatibility interface intended for integrations such as BTT Panda Breath. The interface exposes selected printer information without replacing the original ELEGOO software stack.

### Panda Breath page

An optional Panda Breath page can be enabled under **Settings → Integrations**. The page can embed the accessory's own web interface inside CC2 Control.

The default address is:

```text
pandabreath.local
```

A custom address, such as a local IP address, can also be entered. The browser loads the accessory interface directly, so the device running CC2 Control must be able to access the accessory on the local network.

### DragonBreath compatibility

CC2 Control also provides a DragonBreath firmware option for the integrated accessory page. Enabling it changes the page name and default address to:

```text
dragonbreath.local
```

A manually entered address is preserved. The accessory page is disabled by default.

:::caution[Hardware combinations not guaranteed]
The presence of an integration does not guarantee that every accessory firmware or hardware combination has been validated.
:::

## Settings & appearance

The Settings section groups configuration options into several tabs:

- **Connection** – network connection and LAN access configuration.
- **Integrations** – optional printer and accessory integrations, including experimental features.
- **Appearance** – browser interface appearance preferences.
- **About** – information about the installed CC2 Control application and printer environment.
- **Updates** – checks the signed compatibility catalog and provides the application update workflow.

The interface provides multiple themes and language options. Saved appearance preferences are stored on the printer and shared between supported browsers, including the OrcaSlicer Device view.

A CC2 Control application update is separate from a complete printer firmware update. See [What's new in Community 4.5](/whats-new-4-5/) for the current firmware and CC2 Control versions.

## Diagnostics & system information

CC2 Control exposes printer and application information useful for troubleshooting. The Dashboard provides runtime information such as:

- Printer state.
- System memory.
- Uptime.
- System load.
- MQTT status.

The Settings → About section provides additional application information and, where available, a diagnostics download.

### Diagnostic reports

Before sharing a diagnostic report with the community, review its contents. Remove or redact:

- LAN access codes.
- SSH passwords.
- Authentication tokens.
- Device serial numbers.
- MAC addresses.
- Private network information.
- Personal filenames or other sensitive information.

Never publish credentials or unrestricted system logs.

## Idle motor release

Community Firmware includes an idle motor release workflow managed by CC2 Control. On the supported firmware configuration, the printer's normal idle timeout does not release the stepper motors in the same way as standard Klipper.

CC2 Control therefore sends `M84` after the printer has remained idle for ten minutes, provided that:

- Both heater targets are zero.
- No movement is taking place.
- No console command is running.
- The printer remains in the idle state.

Printing, paused printing, other machine states or stale telemetry restart the waiting period. After the motors have been released, the axes must be homed again before manual movement.

## New in Community 4.5

- **Appearance studio** – open **Appearance** in the sidebar, or **Settings → Appearance → Open appearance studio**: custom colour palettes (including the new dark **Ember** and light **Rose** themes), dashboard layouts and widgets, named profiles, advanced font, density and corner settings, and JSON import/export. The printer's touchscreen keeps its own look. European Portuguese was added to the browser interface.
- **Printer name** – **Settings → Appearance → Printer name** shows the printer's name in the browser tab and page header and carries it in backups.
- **Connections** – a static Wi-Fi address is applied before native DHCP; verified connections restore missing addresses, routes and rules; LAN ↔ Wi-Fi switching shows **Confirm** and **Cancel** only when the network manager waits for a decision; after USB Ethernet setup, Control checks the new boot and the printer and camera services before you enable the adapter.
- **Controls** – manual **Z moves of 30 and 50 mm** after homing (idle, within native limits); choose the original order or **Y → X → Z** for manual **Home All**; restart from Control or Settings (confirmed, idle); printhead sensor check; cancellable snapped-filament recovery; shared Console shortcuts; live camera URL (HTTPS dashboards default to `/camera/`).
- **Touchscreen extras** – optional Home nozzle and plate long-press menus (switch in **Settings → Integrations**, off by default); with a paired Panda Breath or Dragon Breath, hold the chamber temperature to open its controls.
- **Diagnostics** – **Settings → About** lists the firmware versions the printer reports, and 35 recognised ELEGOO error codes show ELEGOO's explanation with a help link when the printer sends no message.

### New in the Stable Edition and Revision 2

- **OctoEverywhere** – opens CC2 Control through **Connect**. Update the OctoEverywhere plugin, set `frontend_port = 8081` under `[relay]` in `octoeverywhere.conf` and restart the plugin. This applies to the default HTTP panel; with the optional HTTPS password enabled, protected remote access needs a separate compatible Companion configuration.
- **Home Assistant · MQTT Discovery** – adds four read-only sensors for printer state, print progress, nozzle temperature and bed temperature. Configure it under **Settings → Integrations → Home Assistant** and confirm with your LAN code. Off by default; the printer publishes data and accepts no commands through this integration.
- **Panel access** – optional password protection over HTTPS. Configure the certificate before enabling protection; this setting is independent of SSH.
- **Remember LAN code** – saves the code in the browser after the printer verifies it. When panel protection is enabled, sign in first.
- **Trusted hostnames** – **Settings → Connections** allows up to eight names for this printer. DNS, the display name and the HTTPS certificate remain separate.
- **Automatic chamber light** (optional) – turn it on at print start, choose what happens after a successful print and set an idle timeout. Turning the light back on manually while idle starts a full new countdown.
- **Faster responses** – the start page and translations are delivered compressed; motion retries and job state after a lost MQTT reply are improved.

### New in CC2 Control 1.2.48

- **Chamber light** – open **Settings → Integrations** and look for the lightbulb. Enable the card to see the timer and print actions, then save. The timer keeps the idle time already counted if MQTT reports arrive late and local checks still confirm idle.
- **Printer status** – if Control stays on **Initializing**, it can request a fresh MQTT status while the printer is in standby, even with the browser closed. This cannot clear an emergency stop or resume a print.

See [What's new in Community 4.5](/whats-new-4-5/) for the full release overview.

## Related

- [What is Community Firmware](/what-is-community-firmware/)
- [Print management](/print-management/)
- [Bed levelling & calibration](/bed-levelling-calibration/)
- [Canvas & filament management](/canvas-filament-management/)
- [Configuration & access](/configuration-access/)
- [Troubleshooting](/troubleshooting/)
- [Camera Diagnostics](https://github.com/Neme77/centauri-carbon-2-community/blob/main/docs/CAMERA_DIAGNOSTICS.md)
- [GitHub repository](https://github.com/Neme77/centauri-carbon-2-community)
- [GitHub releases](https://github.com/Neme77/centauri-carbon-2-community/releases)
