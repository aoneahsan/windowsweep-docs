---
title: 'Moving from Storage Sense'
description: 'How windowsweep sits beside the Storage Sense built into Windows, which sections cover the caches and leftovers around it, and how to run the two together.'
topics: [compare, moving]
---

# Moving from Storage Sense

<RivalIntro slug="storage-sense" />

Leave it on. windowsweep is for the caches and leftovers around it, and it says what each run reclaimed.

## Which one to pick

<RivalChoice slug="storage-sense" />

## The sections to add

Sections 1, 2, 7 and 8 cover package-manager, build-tool, browser and desktop-app caches. Section 21 reports disk usage. The [sections page](../sections.md) has the full list of paths.

windowsweep does not manage cloud files, and it never clears tracking cookies.

## Running windowsweep alongside it

1. Scan. Its health report has a Storage Sense line, and the rest measures every target without removing anything:

   ```powershell
   npx windowsweep --scan
   ```

2. Rehearse the four cache sections:

   ```powershell
   npx windowsweep --dry-run --only 1,2,7,8 --yes
   ```

3. Run them. Caches cannot be restored once deleted; each program rebuilds its own:

   ```powershell
   npx windowsweep --only 1,2,7,8 --yes
   ```

4. See where the rest of the space sits. Section 21 is read-only and writes its findings to a text file:

   ```powershell
   npx windowsweep --only 21
   ```

Skip section 11. It empties the Recycle Bin permanently, behind its own flag, and Storage Sense may already be doing that on a schedule.

Real runs in the [desktop app](../desktop.md) count against your plan's allowance; a dry-run or the command line never does. The [safety model](../safety-model.md) is the list of what every run refuses.

## What Storage Sense costs

<RivalPrices slug="storage-sense" />

## What each one does

<RivalJobs slug="storage-sense" />
