---
title: 'Verify a white-label licence'
description: 'Check a windowsweep white-label licence by its key or by the website that offers a branded build, and what the licence file at /.well-known contains.'
topics: [white-label, licensing, verification]
---

# Verify a white-label licence

Anyone can check a licence on the [verify page](https://windowsweep.aoneahsan.com/verify-license). Verification is run by windowsweep's licensing service, and the answer shows only public fields: the holder, the product, the groups, the domains, the status and the dates. It never shows an email address or a price.

## By key

A key starts with `WINDOWSWEEP-WL-`. The answer is one of: valid, issued and still being set up, revoked, or not found.

## By website

A website that offers a branded build can serve a licence file at:

```text
/.well-known/windowsweep-white-label-license.json
```

The licensing service reads that file over HTTPS and checks the key it names against the website's own domain. The file names the product, the key, the holder, the domain, a link back to the verify page and the issue date. The windowsweep team adds it when it publishes your build; you do not write it.

## What each answer means

| Answer | What to do |
|---|---|
| Valid | The holder may offer the groups shown, on the domains shown, until the date shown |
| Issued and still being set up | The licence is real, and its first build is not out yet |
| Revoked | The holder no longer has a licence; ask them before you install a branded build |
| Not found | Check the key for a typing mistake, then ask the seller which website their licence names |

A licence answer is about the holder, not about one file. To check a desktop installer, compare its SHA-256 checksum with the one published beside it on the release page. To check the command line, run its `--self-test`, which tries the guards the [safety model](../safety-model.md) describes on that machine.

## What your users' machines send

The command-line tool and the desktop installers do not contact the licensing service. The check is something a person runs, not something your users' machines do.
