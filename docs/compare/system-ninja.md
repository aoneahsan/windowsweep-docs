---
title: 'Moving from System Ninja'
description: 'What carries across from System Ninja to windowsweep, what does not, what System Ninja costs on the date it was checked, and the commands for a first run.'
topics: [compare, moving]
---

# Moving from System Ninja

<RivalIntro slug="system-ninja" />

windowsweep leaves cookies and browser history alone, so this guide moves the cache work and adds the folders removed software left.

## Which one to pick

<RivalChoice slug="system-ninja" />

## Cache work, admin sections, leftovers

Sections 7 to 10 cover browser, desktop-app and Windows user caches and user temp. Sections 12 and 16 reach Windows Update caches and event logs when elevated; section 16 is permanent. The [sections page](../sections.md) lists the paths.

windowsweep does not clear cookies or history, and it has no process manager.

## Bringing the browser routine across

1. Close every browser. Section 7 skips an open one entirely and touches only cache folders, never profile data. It knows Chrome, Edge, Brave, Vivaldi, Opera and Firefox among others; the sections page has the full list.

2. Rehearse the four cache sections:

   ```powershell
   npx windowsweep --dry-run --only 7,8,9,10 --yes
   ```

3. Run them. Once a cache is deleted it is gone, though the browser or app rebuilds it:

   ```powershell
   npx windowsweep --only 7,8,9,10 --yes
   ```

4. Take the Windows Update cache from an elevated run, rehearsing first. Section 16 is deep-gated and stays out of this:

   ```powershell
   npx windowsweep --dry-run --only 12 --elevate --yes
   ```

5. Export the run report as a page you can keep:

   ```powershell
   npx windowsweep --export html latest
   ```

Section 23 lists orphaned AppData folders and section 27 leftover program folders.

In the [desktop app](../desktop.md), a real run counts against your plan's allowance; dry-runs and the command line are never counted. What windowsweep refuses, and why, is in the [safety model](../safety-model.md).

## What System Ninja costs

<RivalPrices slug="system-ninja" />

## What each one does

<RivalJobs slug="system-ninja" />
