---
title: 'Moving from CCleaner'
description: 'What carries across from CCleaner to windowsweep, what does not, what CCleaner costs on the date it was checked, and the commands for a first run without it.'
topics: [compare, moving]
---

# Moving from CCleaner

<RivalIntro slug="ccleaner" />

windowsweep reclaims disk space and installs the updates you pick, nothing else. If you open CCleaner to clear junk and browser files, the steps below do that work.

## Which one to pick

<RivalChoice slug="ccleaner" />

## The sections that clear junk and browser files

The work is split across four sections: 7 for browser caches, 8 for desktop-app caches, 9 for Windows user caches and 10 for user temp. Every path in each is listed on the [sections page](../sections.md).

Three things windowsweep won't do:

- Clear tracking cookies. Cookies, logins and history are left alone in every browser profile. If CCleaner clears cookies for you today, you still need something that does.
- Put background apps to sleep.
- Clean a cloud drive. Cloud-sync folders are on the list of protected paths.

## Your first run without CCleaner

1. Close your browsers. windowsweep skips an open browser entirely instead of clearing round it, so a browser left open keeps its whole cache.

2. Measure. The scan sizes every target and removes nothing:

   ```powershell
   npx windowsweep --scan
   ```

3. Rehearse sections 7 to 10. Every line of output names a path that would go:

   ```powershell
   npx windowsweep --dry-run --only 7,8,9,10 --yes
   ```

4. Run them for real. A deleted cache has no undo; the program it belonged to builds a fresh one:

   ```powershell
   npx windowsweep --only 7,8,9,10 --yes
   ```

For a weekly clean from the command line you need a global install, not a plan: `npm install -g windowsweep`, then `windowsweep --install-task`. The [desktop app](../desktop.md) runs the same engine with its own weekly schedule on [Pro](../plans.md); a real run there counts against your plan's allowance, and dry-runs and the command line never do.

Before the real run, the [safety model](../safety-model.md) lists what windowsweep refuses whatever you type.

## What CCleaner costs

<RivalPrices slug="ccleaner" />

## What each one does

<RivalJobs slug="ccleaner" />
