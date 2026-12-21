---
title: 'Moving from Glary Utilities'
description: 'What carries across from Glary Utilities to windowsweep, what does not, what Glary Utilities costs on the date it was checked, and the commands in order.'
topics: [compare, moving]
---

# Moving from Glary Utilities

<RivalIntro slug="glary-utilities" />

windowsweep does disk cleanup and uninstalling, and none of a toolkit's other jobs. This guide moves those two and leaves the rest of Glary Utilities where it is.

## Which one to pick

<RivalChoice slug="glary-utilities" />

## The two jobs that move

Disk cleanup and uninstalling. Sections 7 to 10 cover temporary files and browser caches. Sections 12 and 16 reach the logs from an elevated run, and section 16 is permanent. Section 26 is the uninstaller. The [sections page](../sections.md) has every path.

What windowsweep has no answer for:

- Registry repair, file recovery and finding duplicates.
- Tracking cookies, if Glary or another tool clears them for you. windowsweep never does.

## Moving the disk cleanup

1. Start with the read-only scan, which measures each target:

   ```powershell
   npx windowsweep --scan
   ```

2. Rehearse the temporary files and internet cache. Nothing goes:

   ```powershell
   npx windowsweep --dry-run --only 7,8,9,10 --yes
   ```

3. Run it. There is no undo for a deleted cache; the program behind it makes a new one:

   ```powershell
   npx windowsweep --only 7,8,9,10 --yes
   ```

4. Add the Windows Update side of the logs, elevated. Section 16, the event logs, is deep-gated and permanent, so it is left out of this command on purpose:

   ```powershell
   npx windowsweep --dry-run --only 12 --elevate --yes
   ```

To uninstall a program, `npx windowsweep --only 26` lists installed programs and runs the uninstaller each one registered.

The [desktop app](../desktop.md) puts a window on the same engine. Real runs there count against your plan's allowance, and dry-runs and the command line are not counted. The refusals behind every section are in the [safety model](../safety-model.md).

## What Glary Utilities costs

<RivalPrices slug="glary-utilities" />

## What each one does

<RivalJobs slug="glary-utilities" />
