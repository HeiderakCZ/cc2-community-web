---
title: Configuration & access
description: How to connect to CC2 Control, find and change the printer LAN access code, recover access and use local SSH.
---

This guide explains how to access and configure CC2 Community Firmware after installation. It covers the initial CC2 Control connection, the printer LAN access code and local SSH access.

## First CC2 Control connection

After installing Community Firmware, CC2 Control is available through a web browser on your local network.

Open CC2 Control in your browser:

`http://PRINTER-IP:8081`

Replace `PRINTER-IP` with the actual IP address of your Centauri Carbon 2, for example `http://192.168.1.50:8081`.

Make sure your computer or mobile device can reach the printer on the same local network.

### Find the printer LAN access code

On the printer touchscreen:

1. Open **Settings**.
2. Select **LAN Only**.
3. Reveal the current LAN access code.
4. Copy the code exactly, preserving uppercase and lowercase characters.

:::caution[The LAN code is not your Wi-Fi password]
- The LAN access code is not your Wi-Fi password.
- Do not use an account-pairing QR code or PIN.
- Pay attention to similar characters, especially `O` and `0`, and `I` and `1`.
:::

### Complete the initial connection

1. Open `http://PRINTER-IP:8081`.
2. Enter the LAN access code in the first-configuration screen.
3. Select **Connect printer**.
4. Allow CC2 Control to save the code and restart its service.
5. Wait for printer and Canvas synchronization to finish.

After successful setup, check that the interface reports **Printer connected** and that printer information is available.

The credentials are stored locally on the printer. An additional manual power cycle is not required for a successful initial setup.

## Changing the LAN access code

If you change the LAN access code using the printer touchscreen, you must also update the saved code in CC2 Control.

1. Open `http://PRINTER-IP:8081`.
2. Navigate to **Settings → Connection**.
3. Enter the new code in **LAN access code**.
4. Select **Change / Revalidate**.
5. Confirm the replacement.

CC2 Control updates the connection configuration and restarts its own service. A printer reboot or power cycle is not required.

## Recovering access after changing the LAN code

If the previous LAN access code prevents you from accessing the configuration workflow, the CC2 Control connection configuration can be reset through SSH.

Connect to the printer using [SSH](#ssh-access) and execute:

```bash
/etc/init.d/cc2-control stop
rm -f /opt/usr/cc2-control/cc2-control.conf
/etc/init.d/cc2-control start
```

Then reload `http://PRINTER-IP:8081`. The initial configuration screen should appear again, allowing you to enter and verify the current LAN access code.

:::caution[Only the connection configuration is reset]
This procedure removes only the CC2 Control connection configuration. Material presets and interface preferences remain intact. Do not delete other configuration files.
:::

## SSH access

Community Firmware provides local SSH access for maintenance and troubleshooting.

### Connection details

| Setting | Value |
| --- | --- |
| Protocol | SSH |
| Username | `root` |
| Default password | `MTY4ODE2` |
| Host | Printer local IP address |
| Port | `22` (default SSH port) |

:::note[Default SSH login]
The default SSH login for Community Firmware is username **`root`** with password **`MTY4ODE2`**.
:::

### Connect from Windows

1. Open **Windows PowerShell**.
2. Run:

   ```bash
   ssh root@PRINTER-IP
   ```

3. Replace `PRINTER-IP` with the printer's local IP address.
4. Enter the SSH password when prompted – by default `MTY4ODE2`.

Password characters are not displayed while typing. This is normal SSH behavior.

Use the default password `MTY4ODE2`, or your own password if you have changed the SSH password on your printer.

:::caution[The SSH password is not the LAN access code]
The SSH password and the printer LAN access code are two different credentials.
:::

SSH is not required for normal CC2 Control browser access or initial LAN configuration. Only execute commands that you understand and that are relevant to the specific maintenance procedure.

## Optional panel protection and trusted host names

- **Panel access** – CC2 Control offers optional password protection of the panel over HTTPS. Configure the certificate before enabling protection. This setting is independent of SSH and does not replace a secure remote-access solution.
- **Remember LAN code** – saves the LAN code in the browser after the printer verifies it. When panel protection is enabled, sign in first.
- **Trusted host names** – **Settings → Connections** allows up to eight names for this printer (for example a hostname you use to reach it). DNS, the display name and the HTTPS certificate remain separate settings.
- **LAN Only uploads** – Community 4.5 Stable Edition includes the fix for the ElegooSlicer upload error 408 with LAN Only enabled, on both CC2 and CC2L.

## Connection verification

After the initial setup, the interface should report **Printer connected** and display printer information. If it does not, work through the checklist below before resetting anything.

### If CC2 Control does not connect

1. Wait until the printer has finished starting.
2. Make sure your computer or phone is on the same local network as the printer.
3. Open `http://PRINTER-IP:8081` with the printer's current IP address.
4. Enter the LAN access code exactly as it appears on the printer touchscreen, paying attention to `O` and `0`, and `I` and `1`.
5. If you changed the code on the touchscreen, update it in CC2 Control under **Settings → Connection** and select **Change / Revalidate**.
6. If the previous code blocks access to the configuration screen, reset the CC2 Control connection configuration over SSH as described in [Recovering access after changing the LAN code](#recovering-access-after-changing-the-lan-code), then enter the current LAN access code again.
7. Do not reset the printer just because the browser interface cannot connect.

If the connection still fails, see [Troubleshooting](/troubleshooting/) and the [FAQ](/faq/).
