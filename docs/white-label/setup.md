---
title: 'Set up a white-label build'
description: 'The order of work for a windowsweep white-label licence: pay or ask for a quote, receive the licence email, send your branding and accounts, then the first builds are published.'
topics: [white-label, licensing, setup]
---

# Set up a white-label build

1. **Pay, or ask for a quote.** Pick the groups on the [white-label pricing page](https://windowsweep.aoneahsan.com/white-label/pricing). Pay opens the licensing service's pay page in the same tab, with the bank details and the reference to quote on your transfer. While transfers are not open, the same page sends a quote request instead.
2. **The licence email.** Once the windowsweep team confirms your transfer, the licence email arrives with your licence key and a certificate. Sending the transfer or returning to the site does not issue a licence; the confirmation does.
3. **Send your branding and accounts.** Reply to the licence email with:
   - the product name and command name;
   - the logo, as SVG if you have it, and your colours;
   - the npm package name or scope, and access to publish it;
   - the GitHub account or organisation the installers are published from.
4. **The first builds go out.** The first branded builds are published under your name. The six months of updates count from the purchase date, not from this step.

## Try the engine before you pay

Everything you would be licensing can be run today, under windowsweep's own name:

```powershell
npx windowsweep --self-test
npx windowsweep --scan
npx windowsweep --dry-run --all --yes
```

The first proves the guards on your machine, the second measures what is there, and the third rehearses the safe batch. None of them removes a file of yours. For the desktop group, install the [desktop app](../desktop.md) as well and take its [walkthrough](../desktop-tours.md).

## Check the first build before you announce it

- Run the same three commands with your own package name. `--version` should print the version you were told to expect.
- Run `--list-targets` and read the protected list. It must match the one in the [safety model](../safety-model.md#never-touched).
- Install the desktop build on a machine that has never had it, so you see the SmartScreen warning your customers will see.
- Look your key up on the [verify page](./verify.md).

## Anything the licence leaves out

If your build needs something the licence does not cover, describe it on the [custom work page](https://windowsweep.aoneahsan.com/white-label/custom-work). It is quoted separately.
