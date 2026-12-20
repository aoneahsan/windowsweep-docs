---
title: 'White-label updates and renewals'
description: 'Six months of updates come with every windowsweep white-label licence. What an update is for each group, and how a renewal of three, six or twelve months extends them.'
topics: [white-label, licensing, updates]
---

# White-label updates and renewals

Every licence includes six months of updates from the purchase date. An update is a windowsweep release rebuilt and republished under your name: new sections, fixes and protection rules as they change.

| Group | How an update reaches your users |
|---|---|
| Desktop app | A new build on your GitHub Releases page; installed copies find it with your update key and offer it |
| Command-line tool (npm) | A new version of your package; the next `npx` run picks it up |

## What a release usually holds

Releases are listed in the [changelog](../changelog.md), newest first, with the sections each one touched. Version 1.5.0, for example, added Store apps to the uninstall list and three sections that install the Windows, driver and app updates a person picks. A change to a protected path is in there too, and it reaches your build in the same way.

The command line has one version number and the desktop app follows it. A customer can read theirs with `--version`, so a support question can start from the right page of the changelog.

## Telling your customers

The desktop app offers an update itself: **Later** or **Install and restart**. A run in progress finishes first. The command line never checks for a release, so a customer who installed it globally has to install the newer package; one who uses `npx` gets the new version the next time `npx` fetches it. If you schedule a weekly run for someone, it uses the global install, so that is the copy to keep current.

## After six months

Without a renewal your builds keep working on the last version published for you. Nothing is switched off.

A renewal adds three, six or twelve months of updates, counted from the later of the renewal date and your current end date. Renew on the [updates page](https://windowsweep.aoneahsan.com/white-label/updates) with your licence key and the email the licence was issued to. The current renewal prices are on that page.
