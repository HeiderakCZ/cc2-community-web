---
title: Print management
description: Manage G-code files, print jobs, the queue and print history in CC2 Control.
---

CC2 Control provides a complete local workflow for managing G-code files, preparing print jobs, monitoring active prints and reviewing print history.

Feature availability may depend on the installed CC2 Control version, printer state and G-code file contents.

## G-code file management

The Files section provides access to G-code files stored on the printer and supported USB storage devices.

### File browser

Available functionality includes:

- Browse the printer's internal G-code storage.
- Browse supported USB storage.
- Navigate nested folders.
- View available G-code files.
- Display embedded G-code thumbnails where available.
- Upload G-code files to the printer.
- Prepare files for printing.

Files are displayed with their embedded preview images when available.

### Upload handling

CC2 Control protects existing files against accidental overwriting.

When OrcaSlicer uploads a file with a name that already exists, CC2 Control saves the new upload under an alternative filename, for example:

- `model.gcode`
- `model (1).gcode`
- `model (2).gcode`

Browser uploads use a different safety rule: an existing filename is not overwritten, and the user must choose another name.

### USB printing

USB G-code files are validated and imported before the printer's native print-start workflow is used.

## Print preparation

The print dialog allows the user to configure available print options before starting a job.

Depending on the installed features and printer configuration, options can include:

- Filament selection.
- Canvas slot or external filament selection.
- Build plate and plate side.
- Saved bed mesh or calibration options.
- Nozzle selection.
- Timelapse recording.

The available options depend on the selected file and the printer's current configuration.

A prepared job can either be started immediately or added to the print queue.

## Print queue

The Queue allows users to prepare print jobs in advance instead of configuring every print individually.

### Queue features

- Add jobs from the print dialog.
- Configure the number of copies.
- Reorder queued jobs.
- Change the number of copies.
- Skip jobs.
- Remove jobs.
- Monitor the next queued job.
- View print progress.
- Display embedded G-code thumbnails.

Queued jobs are stored on the printer, so the browser can be closed without losing the queue.

### Pre-flight checks

Before a queued job starts, CC2 Control checks important conditions, including:

- Whether the G-code file is still available.
- Whether the required filament is available.
- Whether the selected filament matches the job.
- Whether the required build plate and saved mesh are available.
- Whether the selected nozzle is installed.
- Whether the printer is idle and ready.

The user can review the checks before starting the next job.

### Filament-bound queue jobs

Queued jobs are associated with filament information rather than being permanently tied to a specific Canvas slot.

For example, if a filament is moved from one Canvas slot to another, the queued job can use the slot that currently contains the required filament.

The Canvas slot labels must correctly identify the filament.

### Multiple copies

A job can contain multiple copies.

Each copy is treated as a separate print. By default, the next copy waits for the user to start it after the previous print finishes.

### Automatic continuation

CC2 Control also offers an optional setting to start the next copy automatically after a delay.

This option is disabled by default and is intended for suitable workflows where the printed part can clear itself from the build plate.

Before an automatic start, CC2 Control checks filament availability and compatibility. If the required filament cannot be confirmed, the next copy waits for manual confirmation.

## Active job monitoring

The Job section provides additional information about the currently running print.

Depending on the current printer state, it can display:

- Current job information.
- Print progress.
- Printer status.
- Camera view.
- Object information.
- Excluded objects.
- Layer information.
- Interactive job map.

The interface also displays detailed printer sub-states, such as heating, paused printing or other active operations.

## Job map and object exclusion

For G-code files containing supported object labels, CC2 Control can display individual objects on the build plate.

### Object map

The Job page can show:

- Detected print objects.
- Object positions.
- Current object information.
- Excluded objects.
- Layer extrusion paths.

The expanded object functionality depends on object labels being present in the sliced G-code.

### Object preview

Selecting an object can display an approximate 3D preview of its shape.

This helps identify the object before excluding it from the print.

### Exclude object

CC2 Control supports Klipper's `EXCLUDE_OBJECT` functionality.

The user can select an individual object and request its exclusion from the current print.

:::caution[Limitations of object exclusion]
- Object labels must be available in the G-code.
- The action requires confirmation.
- Exclusion is irreversible for the current print.
- It does not remove the object from the original G-code file.
:::

## Print history

The History section displays print jobs recorded by the printer.

Available information includes:

- Print start time.
- Print duration.
- Print result.
- Associated G-code file information.
- Available timelapse information.

The history can be refreshed manually.

The printer currently provides its most recent 50 recorded jobs.

### Reprinting a previous job

CC2 Control can offer a Print action for a previous job when it can identify the original G-code file with certainty.

If the file is missing, duplicated or was modified after the job started, the interface explains why the original file cannot be safely identified.

When the file is available, the Print action opens the Files print dialog.

## Timelapse videos

CC2 Control supports recording and generating timelapse videos using the printer's stored frames.

### Timelapse workflow

1. Enable **Timelapse** in the print dialog before starting a job.
2. Allow the printer to record frames during the print.
3. Open the History section after the print finishes.
4. Use **Create video** if the printer has not yet rendered the stored frames.
5. Download the generated MP4 video when it is ready.

### Important notes

- Video generation is performed by the printer.
- Only one video can be generated at a time.
- The printer must be idle during video generation.
- Generating a video can keep the printer busy for several minutes.
- Download videos you want to keep before deleting their history records.

## History management

CC2 Control allows users to manage completed and stopped print history records.

Available actions include:

- Delete an individual history record.
- Delete all completed or stopped records in the loaded list.
- Refresh the history before performing cleanup.

Deleting a history record does not delete the associated G-code file or video file.

## Camera during printing

The camera can be accessed from the Dashboard and Job views.

CC2 Control also supports a floating camera mini player.

Only one CC2 Control viewer owns the live camera stream at a time. Opening the live camera on another CC2 Control tab or device transfers the stream when the previous page next checks printer state.

The **Watch here** action can explicitly take camera ownership back.

If the camera stream freezes, use the documented camera diagnostic procedure before restarting services or changing printer settings.

## New in Community 4.5

- **File browser** – Files opens in **Internal memory**; switch to **USB drive** at the top, navigate with the breadcrumb and search the current folder and its subfolders. Uploads go into the folder currently open and show the full destination path.
- **Print dialog** – starts on the single Canvas slot that holds the G-code's filament (same material and colour, slot not empty); you still confirm the start.
- **Object exclusion** follows the active job even when a file name is reused, and requires fresh MQTT status.
- **Live progress** – the dashboard uses the printer's current-job percentage while printing or paused and falls back to file progress; large G-code previews load on demand.
- **Timelapse** – both classic display styles signal the end of a recorded print; Control checks the reported video path and size and rejects incomplete downloads.
- **Local read-only print events** – print events with bounded replay and explicit gaps for clients such as Home Assistant.

### New in the Stable Edition and Revision 2

- **Home Assistant · MQTT Discovery** – adds read-only sensors for printer state and print progress (plus nozzle and bed temperatures) when enabled under **Settings → Integrations → Home Assistant**.
- **OctoEverywhere** – opens CC2 Control through **Connect**; see [Advanced tools & integrations](/advanced-tools-integrations/) for the required `frontend_port = 8081` setting.
- **Remember LAN code** – saves the verified LAN code in the browser.

### New in CC2 Control 1.2.48

- **Prepare** – on the classic Community touchscreen, locked movement controls stay visible but dimmed during printing. They remain locked. The semi-original style and CC2L ST7102 graphics stay unchanged.

See [What's new in Community 4.5](/whats-new-4-5/) for the full release overview.

## Related documentation

- [What is Community Firmware](/what-is-community-firmware/)
- [Configuration & Access](/configuration-access/)
- [Canvas & Filament Management](/canvas-filament-management/)
- [GitHub Repository](https://github.com/Neme77/centauri-carbon-2-community)
- [GitHub Releases](https://github.com/Neme77/centauri-carbon-2-community/releases)
