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

## What you need before the first command

A Windows 10 machine on version 1809 or later, or any Windows 11 machine. That is the whole list for the engine:
it is written for Windows PowerShell 5.1, which both versions already carry, and it installs no service, no
startup entry and no dependency of its own. PowerShell 7 works too when you ask for it with `--pwsh`.

Node.js 14 or newer matters only for the two npm paths, `npx windowsweep` and `npm install -g windowsweep`. If the
machine has no Node, clone the repository and run `windowsweep.cmd`, or install the desktop app, which carries the
engine inside it. [Installation](./installation.md) has all three side by side.

You do not need Administrator rights to start. Most sections work in your own profile. The ones that change
Windows itself say so and skip until you elevate, which you can leave for a later session.

## A first session, command by command

This is the order the commands go in on a machine that has never run windowsweep. Nothing before step 5 removes a
file of yours, and step 5 removes only what the sections you allow say they will.

1. **Prove the guards on this machine.** The self-test parses every script, checks that no declared target lies
   inside a protected path, and runs fixtures with a real junction and a path over 400 characters. It ends with a
   pass count and exits non-zero on any failure.

   ```powershell
   npx windowsweep --self-test
   ```

2. **See the reach.** This prints every path each section can touch on your machine, then the 66 protected
   subtrees, one per line. Look for anything of yours on the first list. `--exclude-path` takes a tree out of every
   section for good if you add it to `excludePaths` in the config file.

   ```powershell
   npx windowsweep --list-targets
   ```

3. **Measure.** The scan prints a health report (drives, the hibernation file, disk images, running apps that
   block a cache step), every target with its size on disk, and what the personal-file scanners found. It deletes
   nothing. It writes this run's log and one JSON report, and `--no-report` skips the report.

   ```powershell
   npx windowsweep --scan
   ```

4. **Rehearse.** The dry-run goes through the safe batch as a real run would and prints a `[dry-run] would ...`
   line for each step, with an estimate per section. Read the paths, not only the total.

   ```powershell
   npx windowsweep --dry-run --all --yes
   ```

5. **Run the walkthrough.** On its first run it asks whether you are a developer, shows a pre-scan and then visits
   each section. At each prompt `a` runs it, `s` skips it and `q` quits; Enter means `a`. A section that offers
   files, folders or programs shows a numbered list with nothing selected.

   ```powershell
   npx windowsweep
   ```

6. **Read the summary.** It names the log, the report and the follow-up commands for anything skipped: an
   admin section, or a browser that was open. Close the browser and run the one section the message names.

7. **Do the admin step when you are ready.** The `system` profile runs sections 12, 13 and 14 after one UAC
   prompt. The elevated run writes its own log beside the first.

   ```powershell
   npx windowsweep --profile system --yes --elevate
   ```

The [quick start](./quick-start.md) is the same session in four commands, for when you have read this once.

## How windowsweep decides what goes

Every deletion in windowsweep goes through the same small set of rules, and the rest of the manual assumes them.
Each one is short, and each has its own page when you need the detail.

### Sections keep their numbers

The work is cut into 33 numbered sections, 0 to 32. A section's number never changes meaning: a script that runs
`--only 7` today runs the browser caches section in every later release. When a section is retired it stays in
place as a no-op that says so. [Sections 0-32](./sections.md) has one entry per number.

### Every target is declared

A section can reach only the paths it declares, its targets, and every removal checks that the path lies strictly
inside the root the calling section declared. That is what stops one section wandering into another's territory.
`--list-targets` prints the targets as your machine resolves them.

### The protected list is refused outright

Two helpers, `Remove-PathSafe` and `Send-ToRecycleBin`, carry every file the engine removes itself. Both refuse the
same things in the same order: UNC paths and drive roots, fifteen declared roots, the protected subtrees, patterns
and file names, and anything you excluded. A browser profile is refused twice, once by path and once because its
folder is not on the list of cache folders section 7 knows. No flag lifts a protected path.
[Safety model](./safety-model.md) lists every entry.

### Tiers say what comes back

Each section belongs to one tier. Report sections read and print. Rebuild sections remove caches that the program
which made them makes again. Recycle Bin sections send what you selected to the Recycle Bin. Permanent sections
have no undo: emptying the Recycle Bin (11), clearing event logs (16) and the programs you uninstall (26). The
configuration and update tiers change a setting or install what you picked. Sections 13 and 14 hand their work to
Windows' own tools, and some of what those remove does not come back; the safety model says which.

### The idle gate keeps what you used

Caches go by age. A file is removed only when its newest timestamp is at least 100 days old, and `--days` moves
that window; temp folders use `--temp-days`, three days by default. Windows often leaves last-access times off, so
the engine reads the newest of write, access and creation time, and errs towards keeping. The newest version of a
versioned tool cache, such as a Cypress or Playwright build, is always kept.

### Developer mode changes seven sections

The first interactive run asks whether you write software on this machine. With yes, sections 1, 2, 3 and 5 prune
by the idle gate. With no, they clear their caches completely, and sections 4, 17 and 20 do not run. The answer
never changes what the tool may reach. `--developer` and `--not-developer` override it for one run;
`--forget-developer` asks again. [Developer mode](./developer-mode.md) explains the hundred days.

### Four batch policies

Safe sections run unattended with `--yes`. Opt-in sections (4 and 14) run only when you name them. Deep sections
(11, 15, 16, 20 and 29) are refused in a batch without `--i-understand-deep`. Interactive sections need a person
choosing items, and `--yes` never chooses for you; only a selection you wrote in advance with `--select` or
`--select-file` lets them run unattended.

### Some work needs elevation

Sections 12, 13, 14, 15, 16, 20, 27 and 29 change what only an administrator may change. A machine-wide uninstall
in section 26 and the installs in sections 30 and 31 need it too. Without elevation these skip with a message.
`--elevate` relaunches through a UAC prompt. [Admin sections and elevation](./admin-and-elevation.md) covers each one
and the hibernation decision.

## The 33 sections, by the job they do

The numbers run in the order sections were added, not by subject, so here they are grouped by what each one is
for. Each number has its own entry on [Sections 0-32](./sections.md).

| Job | Sections |
|---|---|
| Developer caches and leftovers | 1 package-manager caches, 2 build-tool caches, 3 test-runner browsers, 4 Android emulators, 5 Docker, 6 editor caches and extensions, 17 stale project build artefacts, 28 superseded tool releases |
| Browser, app and Windows caches | 7 browser caches, 8 desktop-app caches, 9 Windows user caches, 10 user temp, 12 Windows Update and system temp, 13 the Disk Cleanup engine, 14 the component store |
| Files and programs you choose | 18 partial downloads, 19 large or old personal files, 23 orphaned application data, 26 programs and Store apps to uninstall, 27 what uninstalled programs left behind |
| Windows settings and logs | 11 the Recycle Bin, 15 the hibernation file, 16 event logs, 20 disk-image compaction, 29 the Chrome on-device AI model policy |
| Reports that change nothing | 0 system health, 21 disk usage, 22 global packages, 24 programs not modified for a long time, 25 startup items |
| Updates you pick | 30 Windows updates, 31 driver updates and old driver packages, 32 app updates through winget |

A section in the third row never removes anything you did not select. A section in the fifth row removes nothing
at all, in any mode, so `--profile audit` is a safe way to see a machine's state before deciding anything.

## Picking what to run

Three ways to choose, and they combine.

| You want | Use | Example |
|---|---|---|
| Every section, one prompt at a time | the walkthrough | `npx windowsweep` |
| One section from a list | the menu | `npx windowsweep --menu` |
| The safe batch, unattended | `--all` | `npx windowsweep --all --yes` |
| Exact sections | `--only` | `npx windowsweep --only 1,3,5-7 --yes` |
| A named bundle | `--profile` | `npx windowsweep --profile dev --dry-run` |
| A bundle minus one | `--exclude` | `npx windowsweep --profile deep --exclude 14 --yes` |

The six profiles are `dev` (1, 2, 3, 4, 5, 6, 17 and 28), `minimal` (7, 8, 9 and 10), `cache-only` (1, 2, 3, 6, 7, 8
and 9), `system` (12, 13 and 14), `deep` (everything except the deep-gated and interactive sections) and `audit` (0,
21, 22, 24 and 25, which only read). A profile adds nothing a section does not already do. Rehearse a new one with
`--dry-run` first. [Profiles](./profiles.md) has the full table.

## The command line or the desktop app

The desktop app is a window over the same engine. It runs the bundled script with `--json --no-color`, reads the
section list from it and reimplements no cleanup logic, so the refusals are identical. What it adds is sight: the
catalogue as a table you can filter, the engine's log as it arrives, a table of what each section reclaimed, and a
picker for the sections that ask you to choose.

The two differ in what leaves the machine. The command line sends nothing; only sections 30, 31 and 32, for the
rows you pick, ask Windows Update or winget to download. The window sends usage events and crash reports, with no
switch to turn them off, and checks for its own updates on start. [Desktop app](./desktop.md) lists every
destination and what is never sent.

They also differ in counting. Nothing typed at the command line is counted. The desktop app counts real runs, the
ones that can change files, against its plan; dry-runs, scans and reports never count. [Desktop
plans](./plans.md) explains the Free allowance, Pro and Team.

## Where windowsweep writes

Every command-line path writes the same data folder, so clearing npm's cache never loses your history.

| What | Where |
|---|---|
| Session logs | `%USERPROFILE%\.windowsweep\logs\` |
| JSON reports and exports | `%USERPROFILE%\.windowsweep\reports\` |
| Debug and crash bundles | `%USERPROFILE%\.windowsweep\feedback\` |
| Saved settings | `%USERPROFILE%\.windowsweep\config.json` |
| Desktop app runs | `%LOCALAPPDATA%\com.aoneahsan.windowsweep\runs\`, one folder per run |

`WINDOWSWEEP_HOME` moves the whole folder; `--logs-dir` and `--reports-dir` move the two halves. `--reports` opens
a small manager for past reports, `--export md latest` writes the newest as Markdown, and `--stats` prints the run
history with its running total. [Reports and logs](./reports-and-logs.md) describes each file, including the
`.reg` exports that sections 26 and 27 write before they remove a registry entry.

## Running it every week

A global install can schedule the safe batch for you. `--install-task` registers a weekly Scheduled Task, Sundays at
03:00, as your own user, which starts when the machine is next available if it was off and stops after three hours.
It runs `--all --yes --quiet --no-color --notify`, so the interactive sections never run in it. Under `npx` the
installer refuses with exit code 3, because the task would point at a copy npm may later delete.

```powershell
npm install -g windowsweep
windowsweep --install-task
```

`--uninstall-task` removes it. The desktop app has a weekly scheduled run of its own on the Pro and Team plans.

## Scripting and automation

`--json` writes exactly one line to standard output, the run's summary, and sends every human line to standard
error. In that mode each section also brackets itself on standard error with `##windowsweep section=N event=start`
and `event=end` lines, so a caller can show progress. The exit code says how the run went:

| Code | Meaning |
|---|---|
| 0 | Success |
| 1 | A section failed, or the self-test found a failure |
| 2 | A usage error, or an interactive mode started without a console |
| 3 | A section named in `--only` was refused, or an installer was started from `npx` |
| 130 | Interrupted with Ctrl-C |

The [CLI reference](./cli-reference.md) has every key of the JSON summary and the line formats a `--select-file`
accepts. The [AI integration guide](./ai-integration-guide.md) is written for a script or an agent driving the
tool: what it may rely on, and what `--yes` never covers.

## When something goes differently

Most surprises have a one-line cause. Start with the message, then the session log, which records every skipped or
refused path with its reason.

| What you see | Where to look |
|---|---|
| `running scripts is disabled on this system` | [Troubleshooting](./troubleshooting.md): use `npx windowsweep` or `windowsweep.cmd`, which bypass the policy for that one run |
| `REFUSE (inside protected: ...)` | [Safety model](./safety-model.md): the refusal is the design, and nothing bypasses it |
| `skipped: chrome is running` | Close the browser, then run the section number the message names |
| `needs Administrator rights - skipped` | [Admin sections and elevation](./admin-and-elevation.md) |
| `refused in batch mode without --i-understand-deep` | The batch policies above, then [CLI reference](./cli-reference.md) |
| Less space back than the scan showed | The idle gate kept recent files, or an app held them; [Troubleshooting](./troubleshooting.md) |
| The desktop app asks for an update first | [Installing a required update](./updates.md) |
| Windows says "Windows protected your PC" | [Desktop app](./desktop.md): the installer has no paid code-signing certificate |

If the table does not have it, `windowsweep --debug-bundle` zips the latest log and report for an issue, and
`--report-issue` opens a pre-filled GitHub issue after asking you first. Neither sends anything by itself.

## Words this manual uses

The same words mean the same thing on every page here, in the engine's output and on the website.

| Word | Meaning |
|---|---|
| section | A numbered unit of work, 0 to 32, whose number is a promise |
| target | One declared path a section can reach |
| dry-run | The rehearsal: the same command with `--dry-run`, which removes nothing of yours and writes its own log and report |
| protected | Refused by the deletion helpers, whatever flag is given |
| the chokepoint | `Remove-PathSafe` and `Send-ToRecycleBin`, through which every file the engine removes itself passes |
| the idle gate | The age rule that keeps cache files used within `--days` |
| developer mode | Your answer to the first-run question, which changes seven sections |
| safe batch | What `--all` runs; nothing in it asks you to choose |
| deep section | One that is permanent or changes Windows itself, refused in a batch without `--i-understand-deep` |
| real run | In the desktop app, a run that can change files; the only thing a plan counts |
| elevation | Windows' administrator permission, asked for through UAC with `--elevate` |

## Removing windowsweep

Undo the two optional installers first, then the data folder, then the package. `--uninstall-data` asks before it
deletes `%USERPROFILE%\.windowsweep`, and `--yes` does not answer that question for it.

```powershell
windowsweep --uninstall-task
windowsweep --uninstall-alias
windowsweep --uninstall-data
npm uninstall -g windowsweep
```

The desktop app uninstalls from Windows' Apps settings like any other program.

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
