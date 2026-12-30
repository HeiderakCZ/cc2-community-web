---
title: CC2 Community
description: Community firmware, CC2 Control and clear guides for the ELEGOO Centauri Carbon 2 – what it is, how to install it and how to get the most from your printer.
template: splash
hero:
  title: Community firmware for the ELEGOO Centauri Carbon 2
  tagline: Open firmware, a modern browser control panel and clear guides – built together by the community. New here? Learn what it is, then follow the first installation.
  image:
    html: |
      <figure class="cc2-hero-shot">
        <img src="/images/cc2-control/control-dashboard.png" alt="CC2 Control in a web browser: dashboard with live camera, printer status and quick actions" width="1920" height="1080" loading="eager">
        <figcaption>CC2 Control – the web interface included with Community Firmware</figcaption>
      </figure>
  actions:
    - text: What is Community Firmware?
      link: /what-is-community-firmware/
      icon: open-book
      variant: primary
    - text: First installation
      link: /first-installation/
      icon: right-arrow
      variant: secondary
    - text: GitHub Releases
      link: https://github.com/Neme77/centauri-carbon-2-community/releases
      icon: external
      variant: minimal
      attrs:
        target: _blank
        rel: noopener
---

## New here? Start in three steps

<div class="cc2-steps">
  <a class="cc2-step" href="/what-is-community-firmware/">
    <span class="cc2-step-num">1</span>
    <strong>Find out what it is</strong>
    <span class="cc2-step-text">What Community Firmware adds, how it differs from CC2 Control, which printers are supported and which version to pick.</span>
    <span class="cc2-step-link">What is Community Firmware? →</span>
  </a>
  <a class="cc2-step" href="/first-installation/">
    <span class="cc2-step-num">2</span>
    <strong>Download and verify</strong>
    <span class="cc2-step-text">One Combo download for the Centauri Carbon 2 and Carbon 2 L (Carbon models only). Verify the SHA-256, copy it to a FAT32 USB drive.</span>
    <span class="cc2-step-link">First installation →</span>
  </a>
  <a class="cc2-step" href="/first-installation/#4-install-community-firmware">
    <span class="cc2-step-num">3</span>
    <strong>Install from USB</strong>
    <span class="cc2-step-text">On the touchscreen open Settings → Check for updates → Offline Update and select the package. No FEL, no factory reset – a normal install needs only the USB drive.</span>
    <span class="cc2-step-link">Step-by-step procedure →</span>
  </a>
</div>

## What do you want to do?

<div class="cc2-cards">
  <a class="cc2-card" href="/first-installation/">
    <span class="cc2-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
    <strong>Install Community Firmware</strong>
    <span class="cc2-card-text">You still run the original ELEGOO firmware. From download and checksum to the first reboot.</span>
    <span class="cc2-card-cta">First installation →</span>
  </a>
  <a class="cc2-card" href="/updating-firmware/">
    <span class="cc2-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg></span>
    <strong>Update firmware or CC2 Control</strong>
    <span class="cc2-card-text">Community Firmware is already running and you want a newer version – or just the web interface update.</span>
    <span class="cc2-card-cta">Updating firmware →</span>
  </a>
  <a class="cc2-card" href="/guides/">
    <span class="cc2-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg></span>
    <strong>Set something up or fix a problem</strong>
    <span class="cc2-card-text">Task guides for printing, bed levelling, filament and more – plus troubleshooting and the FAQ.</span>
    <span class="cc2-card-cta">All guides →</span>
    <span class="cc2-card-cta">Troubleshooting →</span>
  </a>
</div>

## Two different things: firmware and CC2 Control

<div class="cc2-panels">
  <div class="cc2-panel">
    <span class="cc2-kind">Firmware</span>
    <h3>Community Firmware</h3>
    <p>The complete printer package: ELEGOO base firmware, the Community touchscreen, <strong>CC2 Control</strong> and SSH. Installed from a USB drive with <strong>Offline Update</strong>.</p>
    <ul>
      <li><strong>Latest release:</strong> Community 4.5 Stable Edition Revision 2 – includes CC2 Control 1.2.47 on ELEGOO 02.02.00.03</li>
      <li><strong>Previous release:</strong> Community 4.5 Stable Edition 1.2.46 – includes CC2 Control 1.2.46</li>
    </ul>
    <p class="cc2-panel-links"><a href="/first-installation/">First installation →</a> <a href="/updating-firmware/">Updating firmware →</a></p>
  </div>
  <div class="cc2-panel cc2-panel--ui">
    <span class="cc2-kind cc2-kind--ui">Web interface</span>
    <h3>CC2 Control</h3>
    <p>The local web interface of the printer, open in any browser at <code>http://PRINTER-IP:8081</code> – dashboard, camera, print queue, calibration, filament and settings.</p>
    <ul>
      <li><strong>Panel-only updates</strong> change just this web interface – not the firmware, touchscreen, Canvas firmware or saved calibrations.</li>
      <li><strong>Latest CC2 Control:</strong> 1.2.47 – included in Community 4.5 Stable Edition Revision 2</li>
      <li>Compatible panel updates are announced by the update bell in CC2 Control</li>
    </ul>
    <p class="cc2-panel-links"><a href="/updating-firmware/#2-cc2-control-updates">How Control updates work →</a> <a href="/whats-new-4-5/">What's new in 4.5 →</a></p>
  </div>
</div>

## Latest releases

- **Community Firmware 4.5 Stable Edition Revision 2** – latest release for Carbon models; includes CC2 Control 1.2.47 on ELEGOO 02.02.00.03 with SSH. [Release on GitHub ↗](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/V4.5-Stable-Rev2-1.2.47) · [What's new](/whats-new-4-5/)
- **Community Firmware 4.5 Stable Edition 1.2.46** – previous release; includes CC2 Control 1.2.46. [Release on GitHub ↗](https://github.com/Neme77/centauri-carbon-2-community/releases/tag/V4.5-Stable-1.2.46)
- **CC2 Control 1.2.47** – latest CC2 Control, included in the Revision 2 Combo. Compatible panel updates are announced by the update bell in CC2 Control.
- **CC2 Control 1.2.46** – previous CC2 Control, included in Community 4.5 Stable Edition 1.2.46.

Older releases – Community 4.5 RC R4.26 (CC2 Control 1.2.37) and Community 4.4.4 (CC2 Control 1.2.29) – remain available on [GitHub Releases](https://github.com/Neme77/centauri-carbon-2-community/releases). All packages, checksums and release notes are there too; always read the release notes for compatibility before installing. Optional extras – the semi-original display kit, CC2 Assist 7.5.0 Rev2 and Clean C2.1 with SSH – are described on the [Updating firmware](/updating-firmware/) page.

## Guides at a glance

<div class="cc2-links">
  <a href="/what-is-community-firmware/">What is Community Firmware?</a>
  <a href="/print-management/">Print management</a>
  <a href="/bed-levelling-calibration/">Bed levelling &amp; calibration</a>
  <a href="/canvas-filament-management/">Canvas &amp; filament</a>
  <a href="/advanced-tools-integrations/">Advanced tools &amp; integrations</a>
  <a href="/configuration-access/">Configuration &amp; access</a>
  <a href="/cc2-assist/">CC2 Assist</a>
  <a href="/troubleshooting/">Troubleshooting</a>
  <a href="/faq/">FAQ</a>
</div>

## Community and support

<div class="cc2-community">
  <a class="cc2-community-item" href="https://discord.gg/FGfCaFpm38" target="_blank" rel="noopener"><strong>Discord</strong><span>Ask questions and share your setup with other CC2 owners</span></a>
  <a class="cc2-community-item" href="https://github.com/Neme77/centauri-carbon-2-community" target="_blank" rel="noopener"><strong>GitHub repository</strong><span>Source code, releases and project development</span></a>
  <a class="cc2-community-item" href="https://github.com/Neme77/centauri-carbon-2-community/issues/new/choose" target="_blank" rel="noopener"><strong>Report an issue</strong><span>Bug reports and support requests with logs</span></a>
  <a class="cc2-community-item" href="https://www.facebook.com/groups/1658610779139107" target="_blank" rel="noopener"><strong>Facebook group</strong><span>Share prints, tips and news</span></a>
</div>

<p class="cc2-footnote">CC2 Community is an independent community project by Neme77 and contributors for the ELEGOO Centauri Carbon 2. It is not affiliated with ELEGOO. The project stays open and free – if you find it useful, you can <a href="https://www.paypal.com/cgi-bin/webscr?cmd=_donations&amp;business=gino.nencioni%40gmail.com&amp;item_name=CC2%20Community%20Firmware&amp;currency_code=EUR" target="_blank" rel="noopener">support the maintainer</a>.</p>
