---
title: 'Moving from Avast Cleanup'
description: 'What carries across from Avast Cleanup to windowsweep, what does not, what Avast Cleanup costs on the date it was checked, and the commands in order.'
topics: [compare, moving]
---

# Moving from Avast Cleanup

<RivalIntro slug="avast-cleanup" />

The steps below replace the junk removal and the uninstaller, and say what to do about the subscription.

## Which one to pick

<RivalChoice slug="avast-cleanup" />

## The sections that do this work

Sections 7 to 10 do the junk removal: browser, desktop-app and Windows user caches, plus user temp. Section 26 uninstalls what you pick, and sections 23 and 27 list what removed programs left. The [sections page](../sections.md) details each.

windowsweep puts no program to sleep, rates none as bloatware and can't simulate an uninstall. It doesn't clear tracking cookies either. Avast's page says its browser cleaner deletes them, so if you rely on that, keep a tool that does.

## Leaving the subscription

1. Decide on the subscription separately. Removing Avast One from this machine does not cancel what you pay its maker; that is between you and Avast.

2. Measure first. The scan removes nothing:

   ```powershell
   npx windowsweep --scan
   ```

3. Rehearse the junk removal:

   ```powershell
   npx windowsweep --dry-run --only 7,8,9,10 --yes
   ```

4. Run it. No deleted cache comes back, though each program rebuilds its own:

   ```powershell
   npx windowsweep --only 7,8,9,10 --yes
   ```

5. Replace the app uninstaller with section 26. It runs each program's registered uninstaller, permanently, then offers the leftover folders for the Recycle Bin:

   ```powershell
   npx windowsweep --only 26
   ```

For a weekly clean that needs no plan, use the command line: after `npm install -g windowsweep`, the command `windowsweep --install-task` adds a weekly run.

The [desktop app](../desktop.md) is where the Free plan's monthly count applies: each real run there uses one, and dry-runs and the command line use none. The [safety model](../safety-model.md) shows what is refused on every run.

## What Avast Cleanup costs

<RivalPrices slug="avast-cleanup" />

## What each one does

<RivalJobs slug="avast-cleanup" />
