---
title: 'Moving from Microsoft PC Manager'
description: 'How windowsweep sits beside Microsoft PC Manager on a machine you write code on, what PC Manager costs, and the commands that cover the developer caches.'
topics: [compare, moving]
---

# Moving from Microsoft PC Manager

<RivalIntro slug="microsoft-pc-manager" />

It may well be all you need, and nothing here asks you to remove it. The steps below are for a machine you write code on, where package and build caches take the space.

## Which one to pick

<RivalChoice slug="microsoft-pc-manager" />

## What windowsweep adds beside it

Sections 1 and 2 cover package-manager and build-tool caches, and section 8 covers desktop-app caches. Sections 23 and 27 list folders removed programs left behind. The [sections page](../sections.md) names every path.

windowsweep has no equivalent of a boost button, a health check or pop-up management, and it never clears tracking cookies.

## Adding the developer caches

1. Answer the [developer question](../developer-mode.md) honestly on your first interactive run. With yes, sections 1 and 2 keep anything you used in the last hundred days; with no, they clear those caches completely.

2. Rehearse the three cache sections. Each line names a path, and nothing is removed:

   ```powershell
   npx windowsweep --dry-run --only 1,2,8 --yes
   ```

3. Run them. A package or build cache has no undo, but the next install or build fetches what it needs again:

   ```powershell
   npx windowsweep --only 1,2,8 --yes
   ```

4. Go through the leftovers. Both sections ask you to pick, and section 27 needs elevation:

   ```powershell
   npx windowsweep --only 23,27 --elevate
   ```

The [desktop app](../desktop.md) runs this same engine. A real run there uses up your plan's allowance; dry-runs and the command line do not. What windowsweep will never delete is set out in the [safety model](../safety-model.md).

## What Microsoft PC Manager costs

<RivalPrices slug="microsoft-pc-manager" />

## What each one does

<RivalJobs slug="microsoft-pc-manager" />
