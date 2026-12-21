---
title: 'Moving from Wise Disk Cleaner'
description: 'What carries across from Wise Disk Cleaner to windowsweep, what does not, what Wise Disk Cleaner costs on the date it was checked, and the commands in order.'
topics: [compare, moving]
---

# Moving from Wise Disk Cleaner

<RivalIntro slug="wise-disk-cleaner" />

The steps below rebuild a weekly clean in windowsweep: rehearse it, read the list, then put it on a timer.

## Which one to pick

<RivalChoice slug="wise-disk-cleaner" />

## Which sections match

Sections 7, 9 and 10 cover browser caches, Windows user caches and user temp. Section 12 takes Windows Update and system temp when elevated, and sections 23 and 27 list what uninstalled programs left. Each path is on the [sections page](../sections.md).

windowsweep has neither of these:

- A cookie and history sweep. Browser profiles are left alone.
- A defrag or TRIM pass.

## Rebuilding your schedule

1. Rehearse a weekly pass. The `minimal` profile is sections 7 to 10, and the dry-run removes nothing:

   ```powershell
   npx windowsweep --profile minimal --dry-run --yes
   ```

2. Rehearse the old-updates part from an elevated run. That is section 12:

   ```powershell
   npx windowsweep --dry-run --only 12 --elevate --yes
   ```

3. When both lists look right, run the same two commands without `--dry-run`. A deleted cache cannot be brought back, though the program rebuilds it.

4. Put it on a timer. The weekly task refuses to run under `npx`, so install globally first:

   ```powershell
   npm install -g windowsweep
   windowsweep --install-task
   ```

   It runs on Sundays at 03:00 as your user.

Uninstalled residues are interactive here: `npx windowsweep --only 23` for AppData, `--only 27 --elevate` for Program Files, and you pick each folder.

In the [desktop app](../desktop.md), the same engine with a window, a real run counts against your plan's allowance; a dry-run and the command line never do. The [safety model](../safety-model.md) shows what windowsweep refuses on every run.

## What Wise Disk Cleaner costs

<RivalPrices slug="wise-disk-cleaner" />

## What each one does

<RivalJobs slug="wise-disk-cleaner" />
