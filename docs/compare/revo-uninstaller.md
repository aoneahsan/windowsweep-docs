---
title: 'Moving from Revo Uninstaller'
description: 'What carries across from Revo Uninstaller to windowsweep, what does not, what Revo Uninstaller costs on the date it was checked, and the commands in order.'
topics: [compare, moving]
---

# Moving from Revo Uninstaller

<RivalIntro slug="revo-uninstaller" />

windowsweep's uninstaller is plainer. It runs what the program registered, then offers the folders that program left.

## Which one to pick

<RivalChoice slug="revo-uninstaller" />

## Uninstalling here

Section 26 runs the uninstaller a program registered, then offers the folders it left. Section 23 lists orphaned AppData folders, and section 27 lists leftovers in Program Files and ProgramData from an elevated run. The [sections page](../sections.md) describes each.

Two limits to know first:

- Section 26 needs a working registered uninstaller. It can't force out a broken program, and nothing is recorded when a program is installed.
- Tracking cookies are never cleared.

## One program at a time

1. Find the candidates. Section 24 is read-only: it lists installed programs whose files have not been modified for a hundred days or more, largest first. Not modified is not the same as not used, so read it as a shortlist:

   ```powershell
   npx windowsweep --only 24
   ```

2. Open the uninstall section. It is interactive, and `--yes` never picks a program for you:

   ```powershell
   npx windowsweep --only 26
   ```

3. Choose. Each program runs its own uninstaller, and that is permanent. A second list offers the folders it left; the ones you tick go to the Recycle Bin.

4. Look behind older uninstalls, including ones Revo did. Add `--elevate` for section 27:

   ```powershell
   npx windowsweep --only 23,27 --elevate
   ```

Caches are a separate step. Rehearse them with `npx windowsweep --dry-run --only 7,8,9,10 --yes`, then run the same command without `--dry-run`.

The [desktop app](../desktop.md) runs the same sections. Its real runs count against your plan's allowance, while dry-runs and the command line are free of any count. For the paths no section may touch, see the [safety model](../safety-model.md).

## What Revo Uninstaller costs

<RivalPrices slug="revo-uninstaller" />

## What each one does

<RivalJobs slug="revo-uninstaller" />
