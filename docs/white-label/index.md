---
title: 'White-label & licensing'
description: 'What a managed white-label licence for windowsweep covers: the desktop app and the npm command line, rebranded, published and updated under your name. The source stays MIT.'
topics: [white-label, licensing]
---

# White-label & licensing

windowsweep's source is public under the MIT licence. You can read it, build it and fork it today, and a licence does not change that. What a licence buys is the work MIT does not cover: the windowsweep team rebrands the programs, builds them, publishes them under your name and keeps them updated. It also gives you the right to use the windowsweep name and logo, which MIT does not grant.

Every licence is **non-exclusive**. There is no buyout: the code is already public, so there is nothing to hand over.

## What you can license

A licence is sold per group, and a group is offered only when windowsweep itself ships it:

| Group | What you get |
|---|---|
| Desktop app | The desktop window under your product name, as a setup `.exe` and an `.msi` |
| Command-line tool (npm) | The engine on npm under your package name or scope, run with `npx` |

There is no browser extension or phone app, so neither is offered. [What is delivered](./delivered.md) says exactly what each group contains.

## What the program under your name does

Your build cleans the same things windowsweep does, so the rest of this documentation describes it too. It frees disk space on Windows 10 (1809 and later) and Windows 11 through 33 numbered sections. These are the ones a customer is likely to ask you about:

| A customer asks | Sections | In short |
|---|---|---|
| "Why is my drive full?" | [0](../sections.md#0---system-health-report) and [21](../sections.md#21---disk-usage-report) | Reports. They delete nothing. |
| "Can it clear junk files?" | [7 to 10](../sections.md#7---browser-caches) | Browser, app and Windows caches, and temp files. They can't be restored. |
| "Can it remove this program?" | [26](../sections.md#26---uninstall-programs-and-store-apps) and [27](../sections.md#27---leftovers-of-uninstalled-programs) | It runs the program's own uninstaller, then offers what was left. |
| "Will it touch my photos?" | [19](../sections.md#19---large-or-old-personal-files) | Only files the customer picks, and they go to the Recycle Bin. |

You will be answering for a tool that deletes files. Before you buy, run `npx windowsweep --scan` on a machine of your own, then read the [safety model](../safety-model.md) and the [FAQ](../faq.mdx) as if a customer had sent you the question.

## Prices

Each group has its own price, and two groups together take a bundle discount. The current figures are on the [white-label pricing page](https://windowsweep.aoneahsan.com/white-label/pricing), which reads them from the licensing service and shows that service's quote as the total. This documentation does not repeat them, so it cannot go out of date.

## In this section

- [What is delivered](./delivered.md), per group
- [Setup, from payment to the first build](./setup.md)
- [Updates and renewals](./updates.md)
- [Verify a licence](./verify.md)
- [Questions](./faq.md)

The full clauses are on the [licence terms page](https://windowsweep.aoneahsan.com/white-label/license-terms) and in the [Terms of Service](https://windowsweep.aoneahsan.com/terms).
