# Search-console fix log — windowsweep-docs.aoneahsan.com

Newest first. One section per issue. `live-verified` is ours; `indexed` belongs to Google and is never claimed here.
This folder sits under `docs/` and is excluded from the published site (`docusaurus.config.ts`, `exclude`).

## Lighter first load · 2026-12-23

Status: live, gh-pages c0b4525f (main e360f85); 15 files on the live site equal the build.

SEO-34, blocking time on the home page. Most of the first layout went on waiting for the font of each text size on a very long page. The lower blocks now wait: they are laid out in turns, in idle moments after the page has loaded, and a press on a section link lays out the rest first, so it lands on its heading.

## Lighter first load · 2026-12-23

Status: live, gh-pages ba3a5a3e (main 79378d4); 15 files on the live site equal the build.

SEO-34, the blocking time. Code samples stay as served while a page starts; their buttons come alive one by one after the first touch, key or wheel turn, or after 8 seconds, and at once under the mouse (`src/theme/CodeBlock/`). The release channel's code loads after that moment too, so the start-up script goes from 782,091 to 555,030 bytes; the release record itself is still read at the start (`src/lib/release-feed.ts`). A first visit no longer loads the page twice: it reloaded itself when its worker first took over (`src/components/ReleaseGate/`). Local mobile Lighthouse on the home page: performance 91-94 to 97-100, blocking time 238-338 ms to 40-138 ms.

## Lighter first load · 2026-12-23

Status: live, gh-pages bc8abda5 (main 6b5608a); 15 files on the live site equal the build.

SEO-33 and SEO-34, the speed checks. The home page's start-up script goes from 877,208 to 782,091 bytes: React sits in its own file, the code highlighter loads with the first code block, and links on screen are fetched one at a time. Long pages lay out their lower blocks as they come near, and a section link lays out the whole page first so it lands on its heading.

## windowsweep-docs#1 — home strength, compare, white-label, other pages, (A) and (B) · 2026-12-20

Status: live since 2026-12-20, commit `2f7bdc9`, gh-pages `84cdd548`. Rendered at 1440 and 390; live pages match the build; IndexNow 200.

| Box | Was | Now (file) | Contract check (proved on a planted defect) | Live proof |
|---|---|---|---|---|
| Docs home strength, (A) a home of its own | 652 words that opened like the product page; two questions; a 77-character title | `docs/intro.md`: introduction, five-step "Start here", ten "Popular guides", five questions with FAQPage, the free command line as an Offer, links to the website, plans and download | `plugins/seo-contract-home.mts`: lengths and counts, FAQPage equal to the visible text, nothing hidden, last-updated date | live 2026-12-20 |
| 13 compare pages | Prices, dates and claims typed into each guide | `src/components/RivalFacts`, `src/data/competitors.json`, `plugins/comparison-data.mts`: what the tool is, which one to pick, checked date, sourced prices and jobs, all from one file | `plugins/seo-contract-links.mts` `compareProblems`: date, source, nofollow, no typed price, date or address | live 2026-12-20 |
| 6 white-label pages | 152 to 270 words | `docs/white-label/*.md`: the sections a customer asks about, first run, trying the engine first, checking a build, what each verify answer means, four more questions | FAQPage on the questions page, unique title and description | live 2026-12-20 |
| 13 other pages | One or no in-text link to most of them | `src/data/related.ts`, `src/theme/DocItem/Footer`: "Read next" under each page; the mirrored text is unchanged | `inboundProblems`: two other pages link to every page | live 2026-12-20 |
| (B) product band and `/ecosystem` | Neither existed | `src/components/MoreFromZaions`, `src/pages/ecosystem.tsx`, `src/data/ecosystem.json`: 19 main products above the footer, 24 on the page | `showcaseProblems`: order, followed links, every line served, never windowsweep | live 2026-12-20 |
| Rival facts a month old | All 13 tools last checked 7 November 2026 | Every tool's own pages read again on 20 December 2026. `src/data/competitors.json` written again by `yarn compare:data`: Revo Uninstaller Pro $12.47 and Pro Portable $14.97 a year under a holiday banner (were $24.95 and $29.95), Advanced SystemCare's struck-through price $29.99 (was $39.95), Avast Cleanup now named as deleting browser cookies. `docs/compare/avast-cleanup.md:21` says so in a sentence. No other guide typed a fact that changed | `comparisonProblems` passes on the new copy (13 tools, checked 2026-12-20); `yarn typecheck` passes. The built-page contract was not run, because no build was made | live 2026-12-20 |
| Footer links too dark to read | The links in the copyright lines were the page's green, #4d7c0f on slate #303846, 2.36:1 in the light theme | `src/css/custom.css:109`: the footer has its own lime, #a3e635, 7.83:1 on the slate in both themes, with an underline. A column link takes the same lime under the pointer | None. Contrast worked out from the two colours; not looked at in a browser | live 2026-12-20 |

Also: a followed link to the windowsweep project page in the footer; titles at most 70 characters and unique.
Overruled by owner law, as before: no white-label or compare page is noindexed or dropped from the sitemap.

### Pending

| What | Why | Next action |
|---|---|---|
| Indexing | Google decides | Request indexing for `/` |

## windowsweep-docs#1 — [SEO][URGENT][PENDING] URL-level indexing + AEO fix list (audit 2026-11-27) · 2026-11-27 · commit `6e109d9`

Deployed and live-verified 2026-11-27 (gh-pages ec66f21); IndexNow 200 for every sitemap URL. Google outcome pending.

Status: **built and contract-verified, not published yet** (publishing is the main session's step). Each row moves to
`live-verified, google-pending` once the Retest commands pass on the live host. The product-site half is in
`aoneahsan/windowsweep-web`, `docs/search-consoles/fix-log.md`.

| Box | SA | What was wrong (evidence) | Root fix (file:line) | Contract test | Live proof (command → result) |
|---|---|---|---|---|---|
| 1 · home not indexed (Discovered) | SA-P26, P30, P20 | 200 with its own title and canonical; Google has not fetched it. Also found: every slashed address (`/about/`, `/faq/`, `/sitemap/`) answered **404** under `trailingSlash: false` (probed 2026-11-27) | `trailingSlash: true`, `docusaurus.config.ts:308` (was `:271` `false`); publisher graph on every page `:87`, `:297`; FAQPage for the home page's visible questions, `plugins/faq-schema.ts` | `plugins/seo-contract.mts` (`yarn build` → `yarn seo:contract`): `<route>/index.html` only, slashed self-canonical, publisher ids, FAQPage | `curl -s -o /dev/null -w '%{http_code}' https://windowsweep-docs.aoneahsan.com/about/` → 200; `/about` → 301 |
| 2 · 13 `/compare` pages not indexed | SA-P32 | Each page is already this product's own: rival's maker, plans and prices copied with the date read (7 November 2026), a nofollow link to the rival's page, "the part this replaces", the windowsweep sections and commands in order. No thin page; the hub keeps 13 rivals | No content change; slashed URLs and entity graph as above | per-page title/description/canonical | `curl -s https://windowsweep-docs.aoneahsan.com/compare/ccleaner/ \| grep -c 'Last checked 7 November 2026'` → 1 |
| 3 · 6 `/white-label` pages | SA-P32 | Product-specific (desktop `.exe`/`.msi` and npm groups, update keys on GitHub Releases, SmartScreen) | Kept indexable and in the sitemap; FAQPage for `/white-label/faq/` from its visible `##` questions, `plugins/faq-schema.ts` | FAQPage on FAQ pages, every question visible | `curl -s https://windowsweep-docs.aoneahsan.com/white-label/faq/ \| grep -c FAQPage` → 1 |
| 4 · 20 tag pages crawled, not indexed; `/tags/plans` noindex | SA-P32, P31 | Docusaurus generated `/tags/*` from front matter `tags:`; the theme wrappers `src/theme/DocTagDocListPage`, `src/theme/DocTagsListPage` forced noindex on them | Front matter `tags:` → `topics:` in all 40 docs; wrappers deleted; `/sitemap` chips read `topics` (`plugins/site-pages.ts:172`); every old `/tags/<x>/` redirects to the page the topic is about (`plugins/seo-redirects.mts`, `@docusaurus/plugin-client-redirects`, `docusaurus.config.ts:439`); slashed `ignorePatterns` `:413`, `:416` | "a generated tag or author page" fails; "redirect … was not written" fails; no `/tags` in sitemap | `curl -sL https://windowsweep-docs.aoneahsan.com/tags/admin/ \| grep -o 'url=[^"]*'` → `url=/admin-and-elevation/` |
| 5 · feeds / `.md` mirrors | SA-P33 | `/feed.xml` and `llms.txt` "crawled, not indexed" is expected. This host serves no `.md` mirror (`/installation.md` → 404) | None needed; feed links now slashed (`plugins/site-pages-releases.ts:175`, `:188`) | sitemap excludes feeds | `curl -s https://windowsweep-docs.aoneahsan.com/feed.xml \| grep -c 'changelog/#'` → ≥1 |
| 6 · 13 other content pages | SA-P32, P06 | Manual pages specific to this tool; each in the sidebar, `/sitemap` and the footer; lastmod from git (`plugins/site-pages.ts`, `routeKey` fix `:180`, `:410`) | Slashed URLs (the slashless forms now 301 instead of the slashed ones 404ing); `llms.txt` links slashed | sitemap URLs exist, slashed, not redirects | `curl -s https://windowsweep-docs.aoneahsan.com/sitemap.xml \| grep -o '<loc>' \| wc -l` → 43 |
| 7 · AEO: no `sameAs` on the publisher | SA-P20, P30 | `WebSite.publisher` was an inline team node with no `sameAs`; no Person or Zaions node (`publisher: TEAM` at HEAD `docusaurus.config.ts:212`) | One `@graph`: Person `https://aoneahsan.com/#person` (seven `sameAs`), Organization `https://zaions.com/#organization`, the team (`parentOrganization`, product GitHub and npm `sameAs`), WebSite (publisher Zaions, author the person, about the product), SoftwareApplication, SoftwareSourceCode, `docusaurus.config.ts:87-180`, `:297`; footer credit names both, `:578`; `static/llms.txt` Publisher line | "publisher graph lacks …", "the person has no sameAs" | `curl -s https://windowsweep-docs.aoneahsan.com/ \| grep -o 'orcid.org/0009-0006-2311-8687' \| head -1` |
| 8 · AEO: FAQ visible, no FAQPage | SA-P30 | The home page shows "What people ask before they run it" (two bold questions) with no FAQPage; `/white-label/faq/` likewise. `/faq/` already had one (`docs/faq.mdx`) | `plugins/faq-schema.ts`, read off the built HTML at postBuild, in the initial HTML | "FAQPage blocks on an FAQ page", "FAQ question not visible" | `curl -s https://windowsweep-docs.aoneahsan.com/ \| grep -c '"@type":"FAQPage"'` → 1 |

Also fixed on the way (link law, owner 2026-11-25): `zaions.com`, sibling `*.aoneahsan.com` products, the owner's LinkedIn,
ORCID and npm profile and the sibling tools' npm pages were `nofollow` (`plugins/rehype-third-party-links.ts`); they are
do-follow now.

Retired with the tags (owner decision 2026-11-27): `blog/authors.yml` deleted, `onInlineAuthors: 'ignore'`
(`docusaurus.config.ts:387`), so a future post names the team inline and no `/blog/authors` page is generated. The
blog has no post, so no `/blog/*` address was ever published and none needs a redirect.

Overruled by owner law:
- Box 3 "add noindex,follow and drop white-label pages from sitemap.xml" → kept indexable and in the sitemap; they
  name this product's own groups and delivery (link law: public pages are never noindex).
- Box 4 "add noindex,follow to tag pages" → tag pages switched off and their addresses redirected; the noindex
  wrappers were deleted.
- Box 5 "send X-Robots-Tag: noindex on .md mirrors" → none exist on this host; on hosts that have them the rule is a
  `Link: rel="canonical"` header, never noindex.

### Pending

| Box | Why not done | Who | Next action |
|---|---|---|---|
| All rows · publish and live proof | Dispatch forbids deploy | main session | `git fetch o gh-pages:refs/remotes/o/gh-pages`; worktree in the workspace `temp/`; copy `build/` with `.nojekyll`; push `gh-pages`; `gh api -X POST repos/aoneahsan/windowsweep-docs/pages/builds`; render at 1440 and 390; run Retest; IndexNow the changed URLs |
| 1 · aoneahsan.com project page linking here | Portfolio repository, outside this scope | portfolio session | Link the docs home from the project page |
| 1, 2, 3, 6 · indexing | Google's decision | owner (GSC) | After publish: submit `sitemap.xml` again, Request indexing for `/`, Validate fix on the "Excluded by noindex" and tag rows |
| `docs/about.md` naming Zaions and Ahsan Mahmood in its body | The page mirrors `windowsweep/docs/author.md` (product repo, outside this scope); the footer on every page already names both | main session | If wanted, add the sentence to `windowsweep/docs/author.md` first, then mirror |

### Retest

```bash
D=https://windowsweep-docs.aoneahsan.com
for p in "" about faq compare/ccleaner white-label/faq sitemap feed; do printf '%s ' "/$p"; curl -s -o /dev/null -w '%{http_code}\n' "$D/$p${p:+/}"; done   # 200 each
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' $D/about                                 # 301 …/about/
curl -s $D/tags/plans/ | grep -o 'url=[^"]*'                                                     # url=/plans/
curl -s $D/sitemap.xml | grep -o '<loc>[^<]*' | grep -vc '/$'                                     # 0
curl -s $D/sitemap.xml | grep -c '/tags/'                                                        # 0
curl -s $D/compare/ccleaner/ | grep -o '<meta[^>]*name="robots"[^>]*>'                            # index, follow
curl -s $D/ | grep -o '"@id":"https://aoneahsan.com/#person"' | head -1
curl -s $D/ | grep -c '"@type":"FAQPage"'                                                        # 1
yarn build                                                                                       # ends in seo-contract: … passes
```

### 2026-12-21 · seo-submit · docs

- IndexNow: not sent, no key in the facts file
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-23 · seo-submit · docs

- IndexNow: not sent, no key in the facts file
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-23 · seo-submit · docs

- IndexNow: 45 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)
