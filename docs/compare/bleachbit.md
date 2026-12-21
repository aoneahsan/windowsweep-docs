---
title: 'Moving from BleachBit'
description: 'What BleachBit users get from windowsweep, what stays with BleachBit, what each one costs on the date it was checked, and the commands for a first run.'
topics: [compare, moving]
---

# Moving from BleachBit

<RivalIntro slug="bleachbit" />

The two can share a machine, and this guide assumes they will: BleachBit for what it already does for you, windowsweep for what removed programs left behind.

## Which one to pick

<RivalChoice slug="bleachbit" />

## Keep BleachBit, add the leftovers

Sections 7 to 10 clear caches and temp files, and section 12 adds Windows Update and system temp from an elevated run. The [sections page](../sections.md) lists every path.

windowsweep does none of these, so keep BleachBit for any you use:

- Clearing cookies, history, saved passwords and other browser traces. windowsweep leaves them alone in every profile.
- Shredding files, wiping free space, or running on Linux.
- Cleaning rules you wrote yourself. windowsweep's paths are fixed.

## Start with what removed programs left

1. Ask what removed programs left in AppData. The dry-run lists folders no installed program claims and removes nothing:

   ```powershell
   npx windowsweep --dry-run --only 23
   ```

2. Pick from that list for real. Section 23 never picks for you, and what you choose goes to the Recycle Bin:

   ```powershell
   npx windowsweep --only 23
   ```

3. Do the same under Program Files and ProgramData. Section 27 needs an elevated run:

   ```powershell
   npx windowsweep --only 27 --elevate
   ```

4. Uninstall what you no longer use with section 26, which runs each program's own registered uninstaller. Uninstalling is permanent:

   ```powershell
   npx windowsweep --only 26
   ```

BleachBit can stay on cache duty. If you would rather windowsweep took that too, rehearse with `npx windowsweep --dry-run --only 7,8,9,10 --yes`, then drop `--dry-run`.

The [desktop app](../desktop.md) drives the same engine and is where run history syncs. Its real runs count against your plan's allowance; a dry-run or the command line never does. The [safety model](../safety-model.md) has the paths every run refuses.

## What BleachBit costs

<RivalPrices slug="bleachbit" />

## What each one does

<RivalJobs slug="bleachbit" />
