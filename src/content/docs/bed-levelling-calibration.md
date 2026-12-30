---
title: Bed levelling & calibration
description: Use CC2 Control to manage bed meshes, build plates, four-screw alignment and printer calibration.
---

CC2 Control provides an integrated set of tools for bed levelling, build plate management and printer calibration.

The Bed Levelling section combines saved bed meshes, build plate profiles, Side A / Side B management, four-screw alignment and additional calibration tools.

These features help maintain consistent first layers and reliable printing across different build plates, temperatures and nozzle configurations.

## Bed mesh

Bed Mesh compensation measures variations in the build surface and creates a mesh that the printer can use to compensate for differences in bed height during printing.

### Mesh visualisation

CC2 Control provides a visual representation of the printer's full 11 × 11 bed mesh.

The Mesh view includes:

- Interactive 3D surface visualisation.
- 2D mesh value map.
- Minimum and maximum values.
- Mesh range.
- Average value.

The visualisation helps identify uneven areas and understand the overall shape of the measured bed.

### Active mesh

The Active Mesh section displays information about the mesh currently loaded by the printer.

CC2 Control verifies the active mesh profile, matrix and bounds when activating a saved plate mesh.

A saved mesh displayed in the interface is not necessarily active on the printer. Selecting or viewing a saved measurement does not activate it automatically.

## Build plate profiles

The Build Plates library allows users to maintain separate profiles for different physical build plates.

A profile can be created before its first calibration.

### Plate profiles

Each profile can contain:

- Plate name.
- Side A and Side B association.
- Saved bed mesh measurements.
- Bed temperature associated with each measurement.
- Plate-specific Z offset.

An existing mesh stored for a plate side can also be imported into its profile.

### Side A / Side B management

The Centauri Carbon 2 build plate can have different characteristics on each side.

CC2 Control keeps the profiles separate so that the correct mesh and offset can be selected for the physically installed side.

### Saved mesh selection

A saved mesh can be selected using its associated:

- Build plate.
- Plate side.
- Measurement temperature.

The **Mount and activate** action requires confirmation of the physically installed plate.

CC2 Control then verifies that the expected mesh has been activated by the printer.

If the side-slot profile needs to be rewritten, a separate confirmation requests a printer restart.

### Plate Z offset

Each build plate profile can have its own Z offset.

The plate offset is applied on top of the printer's native plate offset and is restored after a printer restart.

When nozzle profiles are configured, the selected nozzle's Z correction is also applied.

Use **Live Z Offset** in CC2 Control when tuning the first layer with a plate-specific offset.

The native touchscreen does not account for the additional plate offset in the same way.

## Four-screw bed alignment

The Bed alignment tool measures the height above the printer's four bed screws using the built-in load-cell probe.

The results show how each corner differs from the front-left reference point and how much the screws should be adjusted.

The measurement is separate from the stored Bed Mesh.

### Measurement modes

CC2 Control provides two measurement workflows.

**Quick**

- Measures all four screw positions.
- Can measure an individual screw again using the front-left corner as a reference.
- Supports repeated measurements and averaged results.
- Can use an existing mesh as a reference.

**With Session**

- Starts a dedicated alignment session.
- Homes the printer and prepares the bed.
- Measures all four screw positions.
- Allows individual corners to be measured again.
- Supports repeating the complete measurement sweep.

The session ends when the user ends it, the printer leaves the idle state or the session times out.

### With mesh

The optional **With mesh** setting allows screw measurements to account for the shape of an existing bed mesh.

The mesh can come from:

- A saved build plate profile.
- A temporary mesh.
- The printer's currently active mesh.

When enabled, CC2 Control separates the overall bed tilt from the plate shape.

Without mesh compensation, the alignment is evaluated using the selected bed temperature instead.

### Measurement results

The results show:

- Measured height at each screw.
- Difference relative to the front-left reference.
- Recommended screw adjustment.
- Adjustment expressed in different units.
- Whether each corner is within tolerance.

The interface can display adjustments as degrees, clicks, fractions of a turn or clock-face positions.

A corner within ±20 µm is considered within tolerance.

### Adjustment guidance

CC2 Control provides recommendations for manual screw adjustment.

The optional **Optimized reference adjustment** suggestion can help reduce the largest required correction while remaining within the protected movement range.

The tool does not turn the screws automatically. All physical adjustments must be performed by the user.

After adjusting the screws, measure again to verify the result.

### Plate shape analysis

When a mesh is available, CC2 Control can calculate the plate shape separately from the overall bed tilt.

The analysis includes:

- 2D plate shape heat map.
- Shape range.
- RMS value.
- Shape classification, such as dome, bowl, saddle, nearly flat or irregular.

The analysis is read-only and does not send changes to the printer.

CC2 Control can also warn about differences between the mesh and screw measurements, including mismatched plate, temperature or nozzle information.

## Nozzle profiles & Z correction

CC2 Control supports nozzle profiles and nozzle-specific Z corrections.

These settings allow the calibration workflow to account for the selected nozzle rather than relying on one shared correction for every nozzle configuration.

The selected nozzle can also be associated with saved bed mesh measurements.

Use the nozzle profile that matches the nozzle physically installed in the printer.

## Nozzle thermal expansion

The printer's nozzle changes length as its temperature increases.

The firmware uses a temperature-dependent compensation table to account for this expansion during movement.

CC2 Control provides an optional **Nozzle expansion** calibration tool for measuring the compensation table for the currently installed nozzle.

### Calibration process

The calibration uses the printer's native `NOZZLE_TEMP_CALIBRATE` procedure.

The process:

1. Uses a cold bed.
2. Heats the nozzle through a sequence of temperature steps.
3. Holds the temperature at each step.
4. Probes the bed centre multiple times.
5. Builds a temperature-dependent compensation table.

The default calibration range is 130–330 °C in 10 °C steps and takes approximately one hour.

### Before starting

Prepare the printer carefully:

- Unload the filament.
- Clean the nozzle.
- Install a clear build plate.
- Make sure the printer can remain undisturbed during calibration.

The procedure blocks other printer operations while it is running.

### Saving the calibration

CC2 Control checks whether the measured table is plausible before keeping it.

A valid table is saved using `SAVE_CONFIG` and becomes active after a printer restart.

The interface offers the restart when required.

The **Use factory table** option removes the custom table so that the factory compensation is used again.

:::caution[Do not interrupt the calibration]
Do not interrupt the calibration or restart the printer unless the interface instructs you to do so. The procedure changes printer configuration and requires careful handling.
:::

## Advanced calibration tools

CC2 Control also provides access to additional printer calibration features.

### PID calibration

PID calibration helps tune heater temperature control.

It is available for supported heater calibration workflows, including hotend PID calibration.

The hotend PID calibration has its own qualified temperature range of 150–300 °C.

### Pressure Advance

Pressure Advance is used to compensate for pressure changes in the extruder during acceleration and deceleration.

Correct tuning can improve corner quality and reduce unwanted material buildup or gaps caused by pressure changes.

### Input Shaper

Input Shaper helps reduce ringing and ghosting caused by printer vibrations during movement.

It is an advanced motion calibration feature intended to improve print quality at higher movement speeds.

The available calibration controls and their exact workflow depend on the installed firmware and CC2 Control version.

## Calibration safety & important notes

- Keep the printer idle before starting bed alignment or calibration procedures.
- Make sure the correct physical build plate and side are selected.
- Use the correct nozzle profile.
- Do not assume that viewing a saved mesh activates it.
- Allow calibration procedures to finish before starting another printer operation.
- Follow the confirmation and restart instructions displayed by CC2 Control.
- Four-screw alignment provides adjustment guidance; it does not physically turn the screws.

## New in Community 4.5

- **Simple Screw Tilt** – a new tab beside the full Bed alignment tools that runs Klipper's `SCREWS_TILT_CALCULATE` for the four bed screws. One four-corner measurement gives one turn per screw (for example `adjust CW 01:15`), using Klipper's screw-thread table (`CW-M3` … `CCW-M6`, default `CCW-M4`), with the first screw as the base or Klipper's common direction. A to-scale bed drawing shows the four numbered screws and a turn arrow for each after measuring.
- **Longer bed PID tuning** – bed PID tuning waits up to 30 minutes for the printer to finish; saving PID values remains a separate, explicit action.
- **Firmware versions** – **Settings → About** now lists the firmware versions the printer reports (base firmware, MCU and other parts) next to the Community version.

### New in the Stable Edition and Revision 2

- **Calibrations hub** – **Calibrations** brings together Input Shaper, hotend and bed PID, load cell tools and Rotation Distance. Use **Home All** right on the Input Shaper card, then confirm calibration separately; dashboard shortcuts still open the relevant tool.
- **Themes and printing** – optionally preselect bed calibration for every print. Compatible jobs use the adaptive mesh; other jobs replace the mesh saved for that side with a full 11 × 11 grid.
- **Build plates & nozzles reset** – backed-up reset of the plate library and separate resets for selected native calibrations with conditional undo. Recalibrate the affected groups before printing.
- **Native calibration permissions** – a separate confirmation and backup is offered before repairing supported file permissions; reset only the groups you need and recalibrate before printing.

See [What's new in Community 4.5](/whats-new-4-5/) for the full release overview.

## Related documentation

- [What is Community Firmware](/what-is-community-firmware/)
- [Print Management](/print-management/)
- [Configuration & Access](/configuration-access/)
- [GitHub Repository](https://github.com/Neme77/centauri-carbon-2-community)
- [GitHub Releases](https://github.com/Neme77/centauri-carbon-2-community/releases)
