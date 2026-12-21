---
title: 'Moving from WizTree'
description: 'How windowsweep sits beside WizTree: one shows where the space went, the other removes known caches. What WizTree costs, and the commands to run after it.'
topics: [compare, moving]
---

# Moving from WizTree

<RivalIntro slug="wiztree" />

windowsweep does a different job, so there is nothing to move away from. Keep WizTree, and use it to check what windowsweep did.

## Which one to pick

<RivalChoice slug="wiztree" />

## Where the two meet

Sections 7 to 10 remove the caches and temp files that may sit near the top of WizTree's list. Section 21 is a plain disk usage report, and section 19 offers large or old personal files for you to pick from, one by one. The [sections page](../sections.md) has the detail.

windowsweep draws no tree map and looks for no duplicates. It doesn't touch tracking cookies either.

## Before and after, measured by WizTree

1. Run WizTree and note the size of your profile folder and `AppData\Local`.

2. Get windowsweep's own view of the same folders. Section 21 is read-only, lists the 20 largest entries in each, and marks the protected ones:

   ```powershell
   npx windowsweep --only 21
   ```

3. Rehearse the cache sections. The output names every path that would go:

   ```powershell
   npx windowsweep --dry-run --only 7,8,9,10 --yes
   ```

4. Run them. A deleted cache cannot be undone; the program it belongs to rebuilds it:

   ```powershell
   npx windowsweep --only 7,8,9,10 --yes
   ```

5. Run WizTree again. The difference is what the run reclaimed, measured by something other than windowsweep.

Large files WizTree showed you in Downloads are section 19's territory: `npx windowsweep --only 19` offers them, you select each one, and selected files go to the Recycle Bin.

The [desktop app](../desktop.md) runs the same sections; its real runs count against your plan's allowance, its dry-runs do not, and the command line is never counted. The [safety model](../safety-model.md) lists the folders no run may enter.

## What WizTree costs

<RivalPrices slug="wiztree" />

## What each one does

<RivalJobs slug="wiztree" />
