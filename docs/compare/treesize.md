---
title: 'Moving from TreeSize'
description: 'How windowsweep sits beside TreeSize: one manages files by size, the other removes known caches. What TreeSize costs, and the steps from hunting by hand.'
topics: [compare, moving]
---

# Moving from TreeSize

<RivalIntro slug="treesize" />

These are different tools, and you may want both. windowsweep only touches paths it has declared, and refuses the protected ones.

## Which one to pick

<RivalChoice slug="treesize" />

## What changes hands

Sections 7 to 10 remove caches and temp files from declared paths. Section 19 offers large or old files from Downloads and folders you add, and they go to the Recycle Bin. See the [sections page](../sections.md) for each path.

windowsweep doesn't move files, sort them by type or scan servers and network shares. It leaves tracking cookies alone as well.

## From hunting cache folders by hand

1. Print the list instead of building it by hand. This shows every path each section can reach on your machine, then the protected ones:

   ```powershell
   npx windowsweep --list-targets
   ```

2. Fence off anything you manage yourself. `--exclude-path` is refused in every section, so a tree you tidy in TreeSize stays exactly as you left it. Rehearse with it in place:

   ```powershell
   npx windowsweep --dry-run --only 7,8,9,10 --yes --exclude-path D:\Archive
   ```

3. Run the same command without `--dry-run`. A cache removed this way has no undo; its program rebuilds it.

4. For the large files TreeSize sorted for you, point section 19 at the folders you choose, then select each file:

   ```powershell
   npx windowsweep --only 19 --personal-roots "D:\Media"
   ```

The [desktop app](../desktop.md) gives the same engine a window. Real runs in it count against your plan's allowance; dry-runs and the command line do not. The [safety model](../safety-model.md) sets out every refusal.

## What TreeSize costs

<RivalPrices slug="treesize" />

## What each one does

<RivalJobs slug="treesize" />
