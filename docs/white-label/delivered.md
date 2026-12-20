---
title: 'What a white-label licence delivers'
description: 'Per group: the rebranded desktop installers on your GitHub Releases with their own update key, and the engine published to npm under your name. The safety model is unchanged.'
topics: [white-label, licensing, desktop, cli]
---

# What a white-label licence delivers

## Desktop app

- The desktop window with your product name, icon and window title.
- The same two installers windowsweep ships: a setup `.exe` (NSIS) and an `.msi`.
- Published on a GitHub Releases page under your account, with an update key made for your build. Installed copies check your releases for updates, never windowsweep's.
- How sign-in, plans and run limits behave in your build is settled before the first build: switched off, or connected to a backend set up for you as [custom work](https://windowsweep.aoneahsan.com/white-label/custom-work).

The installers are not signed with a paid code-signing certificate, exactly like windowsweep's own, so SmartScreen warns on first run. A certificate in your name changes that; its cost is yours.

## Command-line tool (npm)

- The engine published to npm under your package name or scope.
- Your command name, banner and report headers.
- Run with `npx <your-package>`, the way `npx windowsweep` runs.
- Windows 10 (1809 and later) and Windows 11 only, as windowsweep is.

The published package still makes no network calls, so it carries no licence check. The engine's self-test still fails a build that adds one.

## What a person sees on first run

**The installer.** The `.exe` installs for the current user and asks for no administrator rights. The `.msi` installs for every user of the machine, so Windows asks once. SmartScreen then shows *"Windows protected your PC"*, and the person chooses **More info** and **Run anyway**. Put that on your download page before they meet it; the [desktop app page](../desktop.md#windows-may-warn-you-the-first-time-you-install-this) has wording you can follow.

**The command line.** The first interactive run asks one question: whether the person writes code on this PC. The answer decides how much of the package and build caches is kept, and [Developer mode](../developer-mode.md) explains both answers. Every section then names what it would remove before it removes anything.

**The proof.** Both groups write a log and a JSON report for each run, with the bytes each section reclaimed. [Reports and logs](../reports-and-logs.md) lists the fields, which is what you will want open when a customer asks what a run did.

## What does not change

Your build refuses the same protected paths, keeps the same dry-run and the same declared roots. The [safety model](../safety-model.md) applies unchanged. A rebrand changes the name, icon and colours. Changing a rule is custom work, quoted and agreed before anyone writes it.
