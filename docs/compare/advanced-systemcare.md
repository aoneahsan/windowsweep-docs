---
title: 'Moving from Advanced SystemCare'
description: 'What carries across from Advanced SystemCare to windowsweep, what does not, what Advanced SystemCare costs on the date it was checked, and the commands.'
topics: [compare, moving]
---

# Moving from Advanced SystemCare

<RivalIntro slug="advanced-systemcare" />

windowsweep never decides for you. Every section has a number, and you say which ones run.

## Which one to pick

<RivalChoice slug="advanced-systemcare" />

## The sections to choose from

Sections 7 to 10 cover the junk files. Section 12 takes Windows Update and system temp when elevated, section 23 lists orphaned folders, and section 26 uninstalls what you pick. The [sections page](../sections.md) explains each one.

What windowsweep won't do:

- Change what starts with Windows. Section 25 lists startup items and changes nothing.
- Clean the registry at large. Only entries of programs already gone are offered, row by row.
- Sweep online traces. Tracking cookies stay where they are.

## Choosing for yourself

1. Print the catalogue. This lists every path windowsweep can touch, then the protected ones it refuses:

   ```powershell
   npx windowsweep --list-targets
   ```

2. Rehearse the junk-file sections against your own disk:

   ```powershell
   npx windowsweep --dry-run --only 7,8,9,10 --yes
   ```

3. Run them. Deleted caches have no undo, and each program rebuilds its own:

   ```powershell
   npx windowsweep --only 7,8,9,10 --yes
   ```

4. Look at startup separately. Section 25 shows everything that launches at sign-in, and you make changes in Task Manager, where they can be undone:

   ```powershell
   npx windowsweep --only 25
   ```

The [desktop app](../desktop.md) offers the same catalogue as a window. A real run there counts against your plan's allowance; dry-runs and the command line never do. The [safety model](../safety-model.md) covers what no section is allowed to remove.

## What Advanced SystemCare costs

<RivalPrices slug="advanced-systemcare" />

## What each one does

<RivalJobs slug="advanced-systemcare" />
