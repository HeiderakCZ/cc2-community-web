---
title: Canvas & filament management
description: Manage ELEGOO Canvas slots, external filament, spool inventory, material presets, Spoolman and experimental RFID support in CC2 Control.
---

CC2 Control extends the native ELEGOO Canvas workflow with filament management, spool tracking and optional integrations. It gives you access to Canvas slots, the external filament feed, material presets, the local spool inventory and optional Spoolman integration. Some features require a compatible Canvas unit, enabled integrations or a supported printer configuration.

## Canvas integration

CC2 Control supports the native four-slot ELEGOO Canvas system. The Canvas section shows information about the connected unit and its filament slots.

### Canvas slot management

Available workflows include:

- Discovering the connected Canvas unit.
- Viewing the four filament slots.
- Viewing the reported filament material and colour.
- Loading and unloading filament.
- Editing filament information.
- Mapping a physical spool to a Canvas slot.
- Reviewing slot information before printing.

CC2 Control uses the information reported by Canvas when preparing print jobs and managing filament assignments.

### Filament assignment

When a filament is inserted or its material information changes, CC2 Control can ask which physical spool is being used. You can select:

- An existing spool from the inventory.
- A new spool using the filament information reported by Canvas.
- No spool.

This keeps the physical spool inventory synchronised with the filament currently assigned to each slot.

### Auto refill

The **Canvas → Canvas controls → Auto refill** setting exposes the Canvas automatic refill feature. When enabled, Canvas can continue using another slot containing the same filament when the current spool runs out.

The setting is shown after the printer reports its current value. CC2 Control changes it through the printer's native Canvas functionality and waits for the printer to report the updated state.

### Pull-back after cut

The **Canvas → Canvas controls → Pull-back after cut** setting controls how far Canvas retracts filament after cutting it. The supported default range is 60–350 mm.

This setting is useful when the filament tip parks inside a shared tube or an aftermarket 4-in-1 adapter. CC2 Control stores the selected value as an override in the printer's `autosave.cfg`, without editing the vendor configuration directly.

Available actions include:

- Set a custom pull-back distance.
- Save the override.
- Use the printer default to remove the override.

The printer reads the saved value when it starts, so CC2 Control offers a printer restart after saving the setting.

:::caution[Returning to stock firmware]
Restore a value of 350 mm or less before returning to a stock printer program that does not support a higher limit.
:::

## External spool & TPU printing

CC2 Control supports workflows using filament outside the four Canvas slots. This is useful for materials loaded directly through the external spool path, including:

- TPU.
- Speciality filaments.
- Materials that are not currently loaded into Canvas.

The print preparation workflow can associate a job with the external filament feed. The external spool can also be represented in the local spool inventory, so its filament information and remaining weight are managed alongside Canvas spools.

External-spool printing remains available on a Centauri Carbon 2 without Canvas.

## Material presets

CC2 Control supports user-defined material presets, stored locally under:

```text
/opt/usr/cc2-control
```

Material information can be used by print preparation and related workflows. The selected material can also provide information used by other printer features, such as temperature-aware calibration and bed alignment. The available material options depend on the installed CC2 Control version and printer configuration.

## Spool inventory

The **Spools** section provides a local filament inventory. It can track physical spools and associate them with Canvas slots or the external spool holder. Spool inventory editing is available even when automatic spool tracking is disabled.

### Enabling spool tracking

Spool tracking is initially disabled. Select **Turn on spool tracking** on the Spools page to enable automatic tracking. Once enabled, CC2 Control can associate filament consumption reported by the printer with the selected physical spool.

### Adding spools

The inventory lets you maintain information about individual filament spools. Spools can be organised by:

- Manufacturer.
- Material.
- Colour.
- Remaining filament weight.
- Warning level.

Identical spools can be grouped together in the inventory. The **Add another like this** action creates another full spool based on an existing entry.

### Assigning spools to Canvas slots

When filament is inserted into a slot or the filament assignment changes, CC2 Control can display the **Which spool is it?** dialog. It offers:

- The spool previously assigned to that slot.
- Matching spools from the inventory.
- A new spool using the filament information reported by the printer.
- No spool.

The inventory can be searched and browsed by manufacturer, material and colour. The dialog can remain unanswered while printing continues; filament consumption reported in the meantime is assigned once the spool selection is made.

### Updating Canvas information

When the selected physical spool differs from the filament currently reported by Canvas, CC2 Control can offer to write the spool's manufacturer, product line and colour to the slot. This is also useful when a slot contains filament but does not report its material or colour.

If an update cannot be performed, CC2 Control explains why, for example when the reported information already matches or the printer is busy.

### Filament consumption

When spool tracking is enabled, CC2 Control uses the filament actually extruded from the slot as reported by the printer service. This includes:

- Normal printing.
- Purges between colours.
- Prints that are cancelled.
- Prints that fail.

Slicer estimates are not used as the consumption source. A spool that runs out during printing is set to zero when the printer moves on to another spool. When a spool is removed from the printer, its remaining weight is returned to the inventory.

:::caution[Not tracked automatically]
Filament changes made manually while a print is paused, and filament loaded outside a print, are not included in automatic consumption tracking.
:::

### Weighing a spool

The **Weigh** action lets you correct the remaining filament amount. Enter either:

- The complete spool weight measured on a scale, together with the empty spool weight.
- The remaining filament weight directly.

Each spool keeps a history of prints, run-outs and weight corrections. A warning is displayed when the spool falls below its configured warning level.

### Inventory organisation

The inventory groups spools by manufacturer, material and colour. Identical spools can appear as a grouped row showing:

- Number of spools.
- Fill levels.
- Assigned slots.
- Combined weight.

A colour is marked as running low when all spools of that colour together fall below the warning level.

### Filament selection during print preparation

When spool tracking is enabled, the print dialog can show the physical spool assigned to each tool, including:

- Selected spool.
- Remaining weight.
- Estimated filament requirement when the G-code contains filament-length information.

The queue can also be prepared for a filament that is not currently loaded into the printer. Such a job waits until the required filament is available in a Canvas slot or the job is reassigned.

## Spoolman integration

CC2 Control supports optional integration with Spoolman, an external filament inventory used alongside the printer's local spool management. This is useful if you maintain a larger filament catalogue or manage spools across multiple printers. The CC2 Control Spools section remains the local interface for tracking filament assigned to the printer.

### Integration notes

- Spoolman integration is optional.
- The integration must be configured before it can be used.
- Spool information is retrieved from the configured Spoolman service.
- Availability and synchronisation depend on the connection and the installed CC2 Control version.

When using Spoolman, allow the printer and integration time to retrieve updated spool information after making changes to the external inventory.

## Open RFID support

Community Firmware includes optional experimental support for using the Canvas RFID reader beyond the original producer filter. Supported RFID tag layouts can be decoded and reviewed before assigning the detected filament to a Canvas slot.

### Activation

RFID support is optional. Activation is requested from **Settings → Integrations**.

A Centauri Carbon 2 without Canvas does not need RFID activation, and external-spool printing remains available without it.

### RFID assignment workflow

1. Scan an RFID tag.
2. Review the detected material, colour and temperature information.
3. Select the Canvas slot.
4. Confirm the assignment.

You can review the detected information before writing it to a slot.

### Important limitations

- Experimental RFID support does not guarantee compatibility with every filament brand.
- Tested tag families do not establish universal compatibility.
- Material assignment and physical filament presence are separate.
- Activation requires the displayed restart and validation steps.
- Once activation is confirmed, it cannot simply be cancelled.

The original Canvas firmware can be restored, but returning to it requires the documented restoration process, including another transfer and additional full printer reboots.

### Community contributions

The RFID decoder and integration are open to additional tag layouts and implementations. When reporting an unsupported tag, provide reproducible evidence and avoid publishing personal tag data or credentials. Decoder-layout attribution remains with **OpenRFID / DnG-Crafts**.

## Data storage

CC2 Control stores its persistent configuration and local spool inventory on the printer. The local application data directory is:

```text
/opt/usr/cc2-control
```

The spool inventory is stored in:

```text
/opt/usr/cc2-control/spools.json
```

This local inventory is separate from an external Spoolman database.

## New in Community 4.5

- **Advanced purge settings** – independent Canvas purge controls for the pre-purge fan command (**I**, 0–255) and the maximum segment length (**K**, 10–300 mm). Both inherit the printer settings until enabled; explicit `M6211` arguments still take priority.
- **Remaining filament on Canvas slots** – with spool tracking on, each Canvas slot shows grams remaining and a bar that turns amber when stock is low.
- **Printer name and Spoolman slot field** – name each printer in **Settings → Appearance**; the optional Spoolman extra field (`cc2_slot`, labels such as `CC2 Canvas 1` … `CC2 External`) shows where every spool is, so several printers can share one Spoolman library. Spools can be searched by ID and synchronised manually, and deleted Spoolman spools leave active stock after two confirmed syncs.
- **Translucent and transparent spools** are distinguished in the inventory while Canvas matching keeps using RGB.
- **Canvas and RFID** – supported migrations retain the journal and original backup; Control recognises a valid RFID reactivation after a migrated configuration was restored and disabled, and can archive a verified leftover marker with confirmation. RFID stays opt-in under **Settings → Integrations**; external-spool printing remains available. `rfid_channel_fault=true` means stop and retain the journal and backups.

### New in the Stable Edition and Revision 2

- **Canvas RFID reconciliation** – after a firmware migration, Control checks older profiles. If a restore stays in phase 9, keep the journal and original `.44` backup and archive the marker only when Control verifies the migration and asks for confirmation.
- **Canvas restore with CC2 Assist** – **Canvas → Check Canvas** checks the model, session, journal and original backup before any transfer; the original `.44` Canvas firmware restore is a separate confirmed step guided jointly by CC2 Assist and CC2 Control. See [CC2 Assist](/cc2-assist/).

### New in CC2 Control 1.2.48

- **Auto refill** – shows an explicit **Off** when the printer reports it; missing data stays unreported.
- **Match material only** – with this enabled, Control waits up to 10 seconds for delayed slot data and explains skipped changes. It never retries an automatic load for the same runout.
- **Spoolman** – linked spools use the explicit starting weight of the individual spool before the filament default; an estimate no longer overwrites saved capacity.

See [What's new in Community 4.5](/whats-new-4-5/) for the full release overview.

## Related

- [What is Community Firmware](/what-is-community-firmware/)
- [Print management](/print-management/)
- [Bed levelling & calibration](/bed-levelling-calibration/)
- [Configuration & access](/configuration-access/)
- [Advanced tools & integrations](/advanced-tools-integrations/)
- [GitHub repository](https://github.com/Neme77/centauri-carbon-2-community)
- [GitHub releases](https://github.com/Neme77/centauri-carbon-2-community/releases)
