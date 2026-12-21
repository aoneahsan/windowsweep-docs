---
id: about-developer
slug: /about-developer
title: 'About the developer, Ahsan Mahmood'
sidebar_label: 'About the developer'
description: 'Ahsan Mahmood builds windowsweep under Zaions: why a Windows cleaner should be free to clean with, the dated releases since 1.0.0, and how it is built.'
topics: [about, developer, zaions]
---

<head>
  <script type="application/ld+json">{`{"@context":"https://schema.org","@type":"AboutPage","@id":"https://windowsweep-docs.aoneahsan.com/about-developer/#page","url":"https://windowsweep-docs.aoneahsan.com/about-developer/","name":"About the developer, Ahsan Mahmood","inLanguage":"en","isPartOf":{"@id":"https://windowsweep-docs.aoneahsan.com/#website"},"about":{"@id":"https://aoneahsan.com/#person"},"mainEntity":{"@id":"https://aoneahsan.com/#person"}}`}</script>
</head>

# Built by Ahsan Mahmood

Ahsan Mahmood, aoneahsan on GitHub, builds windowsweep and the products beside it under Zaions. He built it
because Windows keeps old caches, logs and the leftovers of uninstalled programs, and he wanted the cleaning itself
to be free.

[Visit Ahsan's portfolio](https://aoneahsan.com) · [Zaions, at zaions.com](https://zaions.com)

## Key facts

Checked on 21 December 2026.

- **Price:** Free to clean with. Pro and Team are paid desktop plans; their current prices are on the [pricing page](https://windowsweep.aoneahsan.com/pricing), and what each plan counts is in [Use a desktop plan](./plans.md).
- **Runs on:** Windows 10 (1809 and later) and Windows 11, as `npx windowsweep` or as the [desktop app](./desktop.md).
- **First released:** 3 September 2026, as version 1.0.0 on npm.
- **Current version:** 1.5.1 of the command line; 1.5.0 of the desktop app.
- **Developer:** Ahsan Mahmood, Zaions.
- **Privacy:** The cleanup makes no network calls. What the website and the desktop window send is listed on the website's [privacy page](https://windowsweep.aoneahsan.com/privacy).

## What he wanted from it

macleanup came first, for the Mac. windowsweep is the same idea for Windows: one program that clears old caches,
logs, orphaned app data and what uninstalled software leaves behind. Ahsan thinks Windows should do this work
itself.

The cleaning is free. Every section and every safety check is in the Free plan; what Free limits is the number of
real runs a month in the desktop app. Pro lifts that limit at a price he kept as low as he could. Pro also adds the
weekly scheduled run, reports across machines and a history export, which Free does not have.

It does not clear browser cookies or history, so no page here calls it a tracker remover. Clearing them would sign
you out of every site, and that needs its own design and safety pass first.

## The dated record

Each date below is a release tag, a changelog entry or the commit that recorded the day.

| Date | What happened |
|---|---|
| 3 September 2026 | windowsweep 1.0.0 on npm: 22 numbered sections, and the Windows member of the family beside macleanup and linux-cleanup. |
| 4 September 2026 | 1.1.0: the global packages audit and orphaned application data, sections 22 and 23. |
| 7 September 2026 | The desktop app's first release: the same engine in a window, as an installer for Windows 10 and 11. |
| 8 September 2026 | The website goes online at windowsweep.aoneahsan.com, the same day as 1.2.0. |
| 12 September 2026 | This documentation site is served over HTTPS at its own address, windowsweep-docs.aoneahsan.com. |
| 3 November 2026 | 1.4.0: section 26 uninstalls the programs you pick, and the desktop app gets its Free, Pro and Team plans. |
| 14 November 2026 | 1.5.0: Store apps join the uninstall list, and sections 30 to 32 install the Windows, driver and app updates you pick. |
| 21 November 2026 | 1.5.1, the current release of the command line. The [changelog](./changelog.md) has every entry. |

## How it is built

- The engine is PowerShell, written for the Windows PowerShell 5.1 that every Windows 10 and 11 machine has.
  `npx windowsweep` fetches it from npm, and it has no runtime dependencies.
- The desktop app is a Tauri 2 window. It calls the same engine and reimplements none of it.
- The cleanup itself makes no network calls. The website and the desktop window send usage events and errors, and
  the website's privacy page names each one.
- The source is public on [GitHub](https://github.com/aoneahsan/windowsweep) under the MIT licence.

## More from Ahsan and Zaions

- [Every Zaions product](/ecosystem)
- [Ahsan's projects, on aoneahsan.com](https://aoneahsan.com/projects)
- [Zaions](https://zaions.com)
- [Ahsan on GitHub](https://github.com/aoneahsan)
- [Ahsan on LinkedIn](https://www.linkedin.com/in/aoneahsan)

## Getting in touch

Write through the contact page and the windowsweep team replies. A bug, or a path the tool should know about, goes
to the GitHub issues.

[Contact page](https://windowsweep.aoneahsan.com/contact) · [GitHub issues](https://github.com/aoneahsan/windowsweep/issues)

Last Updated: 2026-12-21
