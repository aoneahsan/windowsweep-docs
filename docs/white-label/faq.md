---
title: 'White-label questions'
description: 'Answers about the windowsweep white-label licence: MIT and the name right, source code, exclusivity, what happens after six months, code signing and payment.'
topics: [white-label, licensing, faq]
---

# White-label questions

## Is the code not free already?

It is, under MIT, and anyone can build it. The licence pays for the builds, the publishing and the updates under your name, and for the right to use the windowsweep name and logo, which MIT does not grant.

## Do I get a private copy of the source?

There is none. Everything that builds both programs is in the public repository at [github.com/aoneahsan/windowsweep](https://github.com/aoneahsan/windowsweep).

## Is the licence exclusive?

No. Every licence is non-exclusive, and with public code there is no buyout that could make one exclusive.

## What happens after six months?

Your builds keep working on the last version published for you. A renewal of three, six or twelve months starts the updates again. See [Updates and renewals](./updates.md).

## Will SmartScreen warn about my installer?

Yes, unless you buy a code-signing certificate. windowsweep's own installers are not signed with a paid certificate either.

## Can I license only the command line?

Yes. The desktop app and the npm command line are separate groups with separate prices. Both run the same PowerShell engine, so a customer who starts with one and moves to the other meets the same section numbers.

## Can I change what my build deletes?

Not as part of the licence. The [protected paths](../safety-model.md#never-touched), the dry run and the rule that personal files are always picked by hand stay as they are. A new section, or a path your customers need cleared, is [custom work](https://windowsweep.aoneahsan.com/white-label/custom-work): it is quoted first, and it has to pass the engine's self-test like any other.

## Will my command line contact anyone?

No. The engine holds no network call, and its self-test fails a build that adds one. Sections 30, 31 and 32 ask Windows Update or winget for the updates a person picks, and that is Windows doing the download.

## Does it work on a Mac or a Linux server?

No. It runs on Windows 10 (1809 and later) and Windows 11. [macleanup and linux-cleanup](../about.md#the-cleanup-family) are separate programs, and this licence does not cover them.

## How is a licence paid for?

By bank transfer. Pay on the [white-label pricing page](https://windowsweep.aoneahsan.com/white-label/pricing) opens the licensing service's pay page, which lists windowsweep's bank details and the reference to quote. The licence is issued once the windowsweep team confirms the transfer. The [Terms of Service](https://windowsweep.aoneahsan.com/terms) cover payment.
