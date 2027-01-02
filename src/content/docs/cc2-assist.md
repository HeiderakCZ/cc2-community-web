---
title: "CC2 Assist: backup, cleanup and Canvas restore"
description: CC2 Assist 7.5.0 for Windows x64 – backups, archive cleanup, package and version checks and Canvas restore for the Centauri Carbon 2 and CC2L (Revision 2, Control 1.2.47 and 1.2.48).
---

[CC2 Assist 7.5.0 release](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2-Assist-7.5.0-Rev2-1.2.48) · [Download CC2-Assist-V7.5.0-Rev2-1.2.47-1.2.48-Windows-x64.zip](https://github.com/Neme77/centauri-carbon-2-community/releases/download/CC2-Assist-7.5.0-Rev2-1.2.48/CC2-Assist-V7.5.0-Rev2-1.2.47-1.2.48-Windows-x64.zip) · [ZIP checksum](https://github.com/Neme77/centauri-carbon-2-community/releases/download/CC2-Assist-7.5.0-Rev2-1.2.48/CC2-Assist-V7.5.0-Rev2-1.2.47-1.2.48-Windows-x64.zip.sha256.txt)

Windows x64 · CC2 and CC2L (ST7102) · for **Community 4.5 Stable Edition Revision 2** (Control 1.2.47 and 1.2.48).

CC2 Assist is a separate maintenance tool – not printer firmware. This build of **7.5.0** recognises the public Revision 2 versions **1.2.47 and 1.2.48**; its updated profiles check the exact files for each version, including the Canvas recovery module. Check the detected model, firmware and Control version before proceeding. You can install the 1.2.48 Panel Update without running Assist.

:::note[Normal firmware updates do not need CC2 Assist]
CC2 Assist is not needed for a normal update. Install or update Community Firmware from the printer touchscreen with Offline Update, as described in [Updating firmware](/updating-firmware/).
:::

**Verify before running (SHA-256):**

```text
9117f0cfca9ef5b33b34f16ea15a83f69d84509b4a344a38639335b75b16e4d5  CC2-Assist-V7.5.0-Rev2-1.2.47-1.2.48-Windows-x64.zip
```

Verify the ZIP checksum, extract it into a fresh folder, read `READ-FIRST-IT-EN.txt` and follow the included guide. Keep your backups and previous receipts. Select the physical printer model and a private backup folder for that printer. Stop if the profile or a checksum does not match, or if the SSH host key changes.

## What CC2 Assist can do

| Situation | Use |
| --- | --- |
| Check a downloaded package on your PC | **F1 → Check file** – recognises the package on the PC, including the separate classic CC2 and CC2L Clean SSH C2.1 files. |
| Check what is installed on the printer | **Firmware 4.5 → Check current source** – reads the installed firmware base and panel version separately over SSH. A separate update may have changed the active panel. |
| Back up and clean old archives | **Cleanup → Back up old archives** on CC2, or **Plates · CC2L → Save archives** on CC2L. |
| Restore the original Canvas firmware | **Canvas → Check Canvas**, then follow the phases below. |
| Install or update firmware | Not CC2 Assist – use [Offline Update](/updating-firmware/) from a USB drive. |

SSH operations on the Stable Edition require the matching full Combo: CC2 Assist 7.5.0 is built for Community 4.5 Stable Edition Revision 2 (Control 1.2.47 and 1.2.48). A panel update alone leaves the underlying firmware unchanged. An optional classic touchscreen style uses the separate display kit and instructions from the [CC2 Control 1.2.48 release](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/CC2-Control-1.2.48-45SE).

## Back up and clean old archives

1. Wait for a cold, idle printer with all heater targets at zero, an empty queue and no pending operations.
2. On **classic CC2** choose **Cleanup → Back up old archives**; on **CC2L** choose **Plates · CC2L → Save archives**.
3. `ARCHIVES_VERIFIED_NO_DELETION` confirms the backup without deleting anything. Review `targets.txt` and `anomalie.txt`.
4. Only if you want to delete all eligible items, choose **Clean backed-up archives** on CC2 or **Clean saved** on CC2L in the same session and confirm.
5. Keep the PC backup. Wait for `REVIEWED_ARCHIVES_CLEANUP_COMPLETE`. If the button stays disabled or you see STOP, HOLD or an error, keep the report and stop. Never retry a cleanup with an uncertain outcome.

## Restore the original Canvas firmware on Community 4.5 Stable Edition Revision 2

Keep CC2 Control running on the printer and the panel available for confirmations and reconciliation. On **classic CC2** open **SSH & backup**; on **CC2L** open **Plates · CC2L**. Set up the connection and the PC folder. Confirm the printer is idle with no RFID operation or update in progress.

Open **Canvas → Check Canvas**. Assist checks the model, session, journal and original backup. If you only want to check the status, stop here – no firmware is transferred at this stage. The check cannot verify the physical contents of the flash.

:::caution[Check code 125]
If the check returns code 125, stop and keep the report. Leave permissions unchanged. Assist recognises the ELEGOO `/opt` directory with mode `0775` when both owner and group are `root`; it also checks the UDISK mount and keeps all checks on subdirectories.
:::

1. Only if you want to remove the RFID modification and Assist confirms phase 5: wait for a cold, idle printer, tick the confirmation, choose **Restore Canvas .44** within three minutes and confirm once. Keep power and the connection on and do not start other operations.
2. Wait for a successful phase 7 result before rebooting manually. Give Control time to verify the result, then check the state in Assist.
3. At phase 8 confirm **Restore original startup** separately. If Assist does not offer this action, use Control. Follow one procedure only. Reboot manually when prompted. If phase 9 remains after reboot, keep the journal and backup and use **Reconcile RFID** in Control. Archive the marker only if Control verifies the migration and offers this action, and follow its reboot prompt. Phase 10 confirms software completion without a physical flash readback.
4. If the connection drops or the outcome is uncertain, do not repeat the transfer or reboot. Use **Read Canvas status** only, or reopen the same operation with **Open Canvas operation**.

## Safety notes

- Keep every backup, report and log. Raw reports can contain identity data, configuration and network information – keep them private and never publish passwords, LAN access codes or tokens.
- If a check fails or an operation has an uncertain result, stop and retain the report. Do not retry a Canvas write.
- A normal Community firmware update from USB with the standard display needs no device operation in CC2 Assist.
- For help, [open a support issue](https://github.com/Neme77/centauri-carbon-2-community/issues/new/choose) with the app version, printer model, final message and failed step.

## Related

- [Updating firmware](/updating-firmware/) – firmware and CC2 Control updates, optional extras.
- [Canvas & filament management](/canvas-filament-management/) – Canvas, RFID and spool management in CC2 Control.
- [What's new in Community 4.5](/whats-new-4-5/)
- [GitHub repository](https://github.com/Neme77/centauri-carbon-2-community)
