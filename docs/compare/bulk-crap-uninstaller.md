---
title: 'Moving from Bulk Crap Uninstaller'
description: 'What carries across from Bulk Crap Uninstaller to windowsweep, what does not, what it costs on the date it was checked, and the commands in order.'
topics: [compare, moving]
---

# Moving from Bulk Crap Uninstaller

<RivalIntro slug="bulk-crap-uninstaller" />

windowsweep's section 26 is the slower way: you pick, and each program runs its own uninstaller. It fits around a batch tool rather than replacing one.

## Which one to pick

<RivalChoice slug="bulk-crap-uninstaller" />

## Keep it for the batch

Section 26 uninstalls what you pick and then offers the folders each program left. Sections 23 and 27 find what older uninstalls left behind. The [sections page](../sections.md) gives the paths.

windowsweep has no unattended batch removal, and it never clears tracking cookies.

## After the batch

1. Let Bulk Crap Uninstaller do the mass removal first, as you always have.

2. Check AppData for what it missed. Section 23 offers only folders no installed program claims and nothing has touched for the `--days` window, and you choose each one:

   ```powershell
   npx windowsweep --only 23
   ```

3. Do the same in Program Files and ProgramData. Section 27 needs elevation, and chosen folders go to the Recycle Bin:

   ```powershell
   npx windowsweep --only 27 --elevate
   ```

4. Clear the caches the removed programs and the rest of the machine built up, rehearsing first with the `minimal` profile, which is sections 7 to 10:

   ```powershell
   npx windowsweep --profile minimal --dry-run --yes
   ```

   Then the same command without `--dry-run`. Deleted caches are gone for good, and programs rebuild them.

For a single program later, `npx windowsweep --only 26` runs its registered uninstaller and then offers what it left. Uninstalling is permanent.

Real runs in the [desktop app](../desktop.md) count against your plan's allowance; the command line and dry-runs are uncounted. The protected paths are listed in the [safety model](../safety-model.md).

## What Bulk Crap Uninstaller costs

<RivalPrices slug="bulk-crap-uninstaller" />

## What each one does

<RivalJobs slug="bulk-crap-uninstaller" />
