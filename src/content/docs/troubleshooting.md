---
title: Troubleshooting
description: Safe first steps for diagnosing common issues with the Centauri Carbon 2, Community Firmware and CC2 Control.
---

This page provides safe first steps for diagnosing common issues with the ELEGOO Centauri Carbon 2, Community Firmware and CC2 Control. Before changing printer settings or restarting services, identify the affected component and collect the relevant information.

## Symptom → first steps

| Symptom | First steps | Details |
| --- | --- | --- |
| CC2 Control page does not open | Let printer startup finish, check the printer's IP address, open `http://PRINTER-IP:8081`, confirm your computer or mobile device is on the same local network | [CC2 Control is not accessible](#cc2-control-is-not-accessible) |
| Page opens but cannot connect to the printer | Check the configured LAN access code | [LAN access code problems](#lan-access-code-problems) · [Configuration & access](/configuration-access/) |
| Cannot authenticate after changing the LAN access code | Enter the current code in **Settings → Connection** and select **Change / Revalidate** | [LAN access code problems](#lan-access-code-problems) |
| Camera image is paused or frozen | Check whether another tab, device or pop-out window owns the stream, select **Watch here**, close unused viewers | [Camera is not working or the image is frozen](#camera-is-not-working-or-the-image-is-frozen) |
| Firmware or CC2 Control update failed | Save the exact package filename, installed versions and error message; do not retry blindly | [Firmware or application update problems](#firmware-or-application-update-problems) |
| Support needs diagnostic information | Export it under **Settings → About → Download diagnostics** and review it before sharing | [Downloading diagnostic information](#downloading-diagnostic-information) |
| Problem continues | Open a GitHub issue with printer model, versions, time, error message and steps | [Requesting community support](#requesting-community-support) |

## Before you start

When a problem occurs:

1. Check whether the printer is still responding normally.
2. Check the installed Community Firmware and CC2 Control versions.
3. Note the approximate time when the issue started.
4. Record the exact error message, if one is displayed.
5. Check whether the problem affects the printer itself, CC2 Control, the camera or an external integration.

:::caution[Do not reset without a cause]
Do not repeatedly restart services, reinstall firmware or reset the printer without understanding the cause. If a print is running, do not interrupt the network connection or perform stress tests as a diagnostic procedure.
:::

## CC2 Control is not accessible

If the CC2 Control web interface does not open:

1. Allow the printer startup process to finish.
2. Check the printer's current IP address.
3. Open the local interface in a browser: `http://PRINTER-IP:8081`
4. Make sure your computer or mobile device can reach the printer on the local network.

If the page opens but cannot connect to the printer, check the configured LAN access code.

Do not reset the printer just because the browser interface cannot connect.

For additional instructions, see [Configuration & access](/configuration-access/).

## LAN access code problems

If CC2 Control cannot authenticate after changing the printer LAN access code:

1. Open CC2 Control.
2. Navigate to **Settings → Connection**.
3. Enter the current printer LAN access code.
4. Select **Change / Revalidate**.
5. Confirm the replacement.

If the previous code prevents access to the configuration workflow entirely, consult the official installation documentation or request assistance before changing printer files or configuration. See [Recovering access after changing the LAN code](/configuration-access/#recovering-access-after-changing-the-lan-code).

:::caution[Two different credentials]
The printer LAN access code is different from the SSH password.
:::

## Camera is not working or the image is frozen

CC2 Control camera behavior can sometimes be confused with a camera service failure.

Start with these checks:

1. Check whether the camera view is paused.
2. Check whether another browser tab, device or pop-out window currently owns the camera stream.
3. If available, select **Watch here** to take camera ownership.
4. Close unused camera viewers.
5. Check whether the printer itself is still responding.

A paused view or camera ownership message does not necessarily indicate a camera failure.

### Camera diagnostic precautions

Do not:

- Repeatedly reconnect to the camera as a diagnostic test.
- Run connection stress tests.
- Reset USB devices.
- Kill or restart vendor camera processes without maintainer guidance.
- Interrupt Wi-Fi during an active print.

The vendor camera streamer (`ai_camera`) has a separate diagnostic history. High connection turnover has reproduced resource-exhaustion problems in affected versions.

For detailed, read-only diagnostic instructions, see [Camera Diagnostics – Safe First Steps](https://github.com/Neme77/centauri-carbon-2-community/blob/main/docs/CAMERA_DIAGNOSTICS.md).

:::caution[Camera tests and CC2 Control are not the same update]
An experimental camera test is not the same as an official signed firmware or application release. Updating CC2 Control alone does not necessarily update the vendor camera executable.
:::

## Firmware or application update problems

If a firmware or CC2 Control update fails:

1. Record the exact package filename.
2. Record the currently installed firmware and CC2 Control versions.
3. Save the visible error message.
4. Keep existing verified backups.
5. Retain relevant logs and diagnostic information.

:::caution[Do not force a failed update]
Do not repeatedly reinstall packages or modify package metadata to bypass compatibility checks. If the printer refuses an update package, request assistance instead of forcing the installation.
:::

Full Community Firmware updates and CC2 Control application updates are separate procedures. Always use the package and instructions intended for the same release.

For installation and update instructions, see:

- [First installation](/first-installation/)
- [Updating firmware](/updating-firmware/)
- [Community Firmware releases on GitHub](https://github.com/Neme77/centauri-carbon-2-community/releases)

## Downloading diagnostic information

When additional information is needed, CC2 Control may provide a diagnostic export.

If available, navigate to **Settings → About → Download diagnostics**.

The downloaded JSON report is a local support snapshot. It does not automatically send information to GitHub or another external service.

The report can contain selected information such as:

- CC2 Control application version and uptime.
- Memory statistics.
- Printer connection status.
- Nozzle and bed temperatures.
- Selected printer status information.
- Canvas connection and tray-count information.

### Privacy warning

:::danger[Review diagnostics before sharing]
Always review the diagnostic file before sharing it. Do not publish passwords, LAN access codes, tokens, private IP addresses, device identifiers or other sensitive information.
:::

The diagnostic export is not a complete system log and cannot independently prove the cause of a physical printer fault.

## Requesting community support

If the problem persists, [open a GitHub support issue](https://github.com/Neme77/centauri-carbon-2-community/issues/new/choose).

Include the following information whenever possible:

- Printer model.
- Community Firmware version.
- CC2 Control version.
- Approximate time when the problem occurred.
- Exact error message.
- Steps that reproduce the problem.
- What you have already checked.
- Relevant screenshots or reviewed diagnostic information.

:::danger[Never include]
- SSH passwords.
- Printer LAN access codes.
- API tokens or other credentials.
- Private device identifiers.
- Unreviewed diagnostic exports or raw system logs.
:::

Clear and reproducible reports help maintainers identify problems more efficiently.

## Useful resources

- [Community Firmware – GitHub repository](https://github.com/Neme77/centauri-carbon-2-community)
- [Community Firmware releases](https://github.com/Neme77/centauri-carbon-2-community/releases)
- [GitHub Issues – bug reports and support](https://github.com/Neme77/centauri-carbon-2-community/issues)
- [CC2 camera diagnostics](https://github.com/Neme77/centauri-carbon-2-community/blob/main/docs/CAMERA_DIAGNOSTICS.md)
- [Configuration & access](/configuration-access/)
- [Frequently asked questions](/faq/)
