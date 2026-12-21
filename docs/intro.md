---
id: intro
slug: /
title: 'windowsweep documentation: scan, clean, check'
sidebar_label: 'windowsweep documentation'
description: 'The windowsweep manual: install it, scan a Windows PC without deleting anything, read what each of the 33 sections removes, and find the log afterwards.'
topics: [windows, cleanup, cli, disk-space, overview]
---

<head>
  <script type="application/ld+json">{`{"@context":"https://schema.org","@type":"SoftwareApplication","@id":"https://windowsweep.aoneahsan.com/#software","name":"windowsweep","applicationCategory":"UtilitiesApplication","operatingSystem":"Windows 10 (1809 and later), Windows 11","url":"https://windowsweep.aoneahsan.com/","offers":{"@type":"Offer","name":"Command line","price":"0","priceCurrency":"USD","url":"https://windowsweep.aoneahsan.com/pricing"}}`}</script>
</head>

# windowsweep documentation

windowsweep reclaims the disk space that quietly disappears on a Windows machine: package and build caches, browser
and app caches, Windows temp and update leftovers. It runs on Windows 10 and 11, clears old tool versions too, and
can list programs, leftovers and large files for you to choose from. This is the manual for both ways to run it:
the command line, which starts with `npx windowsweep`, and the desktop app, a window over the same engine.

You may be here because drive C: is nearly full, or because someone sent you a command and you want to know what
it does before you press Enter. Both are good reasons to start with a scan. `npx windowsweep --scan` measures
every cleanup target on the machine and deletes nothing.

The work is split into 33 numbered sections, 0 to 32. Section 1 is the yarn cache, 7 is the browsers, 17 is old
`node_modules` folders. Each has an entry that names what it removes and what it leaves alone, so you can run
one and skip the rest. Documents, Pictures, saved logins and cookies are on a list no section can reach.

If you would rather see the product first, the [windowsweep website](https://windowsweep.aoneahsan.com/) shows
what a run looks like, [Download](https://windowsweep.aoneahsan.com/download) has both installers with their
checksums, and [Pricing](https://windowsweep.aoneahsan.com/pricing) has the desktop plans.

## Start here

1. **Check the requirements.** [Installation](./installation.md) covers `npx`, a global install and a clone
   without Node. Windows PowerShell 5.1, which Windows already has, is enough.
2. **Scan.** Run `npx windowsweep --scan` and read the sizes. The
   [quick start](./quick-start.md) shows the four commands in order.
3. **Read what is refused.** The [safety model](./safety-model.md) lists the protected paths and how you can
   test them on your own machine.
4. **Rehearse, then run.** `--dry-run` prints every step of a real run and removes nothing. Drop the flag when
   the list looks right.
5. **Check the result.** Each run leaves a log and a JSON report; [Reports and logs](./reports-and-logs.md)
   says where they are.

## Popular guides

- [Sections 0-32](./sections.md): what each section removes, which flags change it and how it behaves in a dry run.
- [CLI reference](./cli-reference.md): every option, exit code and setting, and `--install-task` for a weekly run.
- [Profiles](./profiles.md): run a named group of sections, such as `dev` or `cache-only`, instead of listing numbers.
- [Desktop app](./desktop.md): the window, the Windows SmartScreen warning on first run, and what the app sends.
- [Developer mode](./developer-mode.md): what changes when you say you write code on this PC.
- [Admin sections and elevation](./admin-and-elevation.md): Windows Update leftovers, the hibernation file and other work that needs Administrator.
- [Troubleshooting](./troubleshooting.md): a section was skipped, a script was blocked, a number looks wrong.
- [Desktop plans](./plans.md): what counts as a real run, and what Free, Pro and Team include.
- [Moving from another cleaner](./compare/index.md): which windowsweep section does the job you used CCleaner, BleachBit or WizTree for.
- [AI integration guide](./ai-integration-guide.md): `--json`, exit codes and the guarantees a script can rely on.

## Questions before a first run

**Will it delete my documents or photos?**
Not on its own. Documents, Pictures, Desktop, Music, Videos and cloud-sync folders are protected. Section 19 can
list large or old files in Downloads and in folders you add; it selects nothing, and the files you pick go to
the Recycle Bin.

**What does it cost?**
The command line is free, with every section and no run limit. The desktop app has a free plan with a monthly
allowance of real runs, and paid plans that remove it. Scans and dry runs are never counted.

**Does it send my data anywhere?**
The command line sends nothing. Sections 30, 31 and 32 ask Windows Update or winget to download the updates you
pick. The desktop app is a separate program that does send usage and crash reports, and there is no switch for
that; [Desktop app](./desktop.md) lists them.

**Can I undo a cleanup?**
Mostly no. Cleared caches are gone and get rebuilt by the programs that own them. Files you pick in section 19
go to the Recycle Bin, and registry entries are exported to a file before they are removed.

**Which version do these pages describe?**
Version 1.5.0 of the desktop app, and version 1.5.1 of the command line, whose only change from 1.5.0 is its
README. The [changelog](./changelog.md) has every release before them.

## The rest of the manual

For the desktop app: [page tours and the walkthrough](./desktop-tours.md),
[installing a required update](./updates.md) and [the policy notice](./legal-notice.md). For everything else: the
[FAQ](./faq.mdx), [who makes windowsweep](./about.md), [the licence for a build under your own
name](./white-label/index.md), [every place it is released](/apps) and the [list of all pages](/sitemap).

Something wrong or missing? [Open an issue](https://github.com/aoneahsan/windowsweep/issues) or use the
[contact form](https://windowsweep.aoneahsan.com/contact) after signing in.
