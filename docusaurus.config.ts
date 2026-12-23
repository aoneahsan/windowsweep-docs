import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { createSitemapItems } from './plugins/site-pages';
import { seoRedirects } from './plugins/seo-redirects.mts';
import faqSchema from './plugins/faq-schema';
import rehypeTableScroll from './plugins/rehype-table-scroll';
import rehypeThirdPartyLinks from './plugins/rehype-third-party-links';
import { BLOG_DESCRIPTION, BLOG_PATH, BLOG_TITLE } from './src/data/blog';
import { darkCodeTheme, lightCodeTheme } from './src/data/code-themes';
import { OTHER_PLATFORMS } from './src/data/platforms';
import { publisherGraph } from './src/data/publisher-graph';
import noGlobalHighlighter from './plugins/no-global-highlighter';
import reactApart from './plugins/react-apart';

// ---------------------------------------------------------------------------
// windowsweep — Documentation site config
// Author: Ahsan Mahmood (https://aoneahsan.com)
// Source package: https://github.com/aoneahsan/windowsweep
//                 (npm: https://www.npmjs.com/package/windowsweep)
//
// Domain derivation (see ~/.claude/rules/docs-sites.md): the product's deployed
// domain is https://windowsweep.aoneahsan.com (the marketing site, live since
// 2026-09-08), so the docs domain is windowsweep-docs.aoneahsan.com. Pinned in
// static/CNAME. The rule derives a docs domain from the VERIFIED deployed
// domain, and both halves now resolve to the same base. HTTPS has been live
// here since 2026-09-12.
//
// Deployment: GitHub Pages ONLY, published manually from a verified build.
// This repo is PUBLIC and contains no Firebase config and no secrets.
// ---------------------------------------------------------------------------

const SITE_URL = 'https://windowsweep-docs.aoneahsan.com';
const SITE_DIR = fileURLToPath(new URL('.', import.meta.url));

/**
 * Whether blog/ holds a post yet. Until it does, the blog stays off: an empty blog page would sit in sitemap.xml with
 * nothing on it, and a Blog link would point at it. The first post added to blog/ turns on the blog, its RSS and Atom
 * feeds, its search index, its dated sitemap entries, its Blog group on /sitemap and Posts on /feed, and the Blog links.
 */
const BLOG_DIR = fileURLToPath(new URL('./blog', import.meta.url));
const HAS_POSTS =
  existsSync(BLOG_DIR) &&
  readdirSync(BLOG_DIR).some((name) => name.endsWith('.md') || name.endsWith('.mdx'));
const TOOL_VERSION = '1.5.0';

// 🔴 The release gate's two public client identifiers come from the environment, never a literal in
// this public repo. Docusaurus loads no .env of its own, so the untracked `.env.local` (then `.env`) is
// loaded here; a variable already set in the shell wins, because loadEnvFile never overwrites one.
for (const file of ['.env.local', '.env']) {
  if (existsSync(file)) process.loadEnvFile(file);
}
const supabaseUrl = process.env.DOCS_SUPABASE_URL?.trim() ?? '';
const supabasePublishableKey = process.env.DOCS_SUPABASE_PUBLISHABLE_KEY?.trim() ?? '';
// 🔴 A production build without them ships a release gate that never reads a record: the live docs
// ran so from 2026-11-04 until this guard (found on the test channel, 2026-11-05). Refuse to build.
if (process.env.NODE_ENV === 'production' && (!supabaseUrl || !supabasePublishableKey)) {
  throw new Error(
    'DOCS_SUPABASE_URL and DOCS_SUPABASE_PUBLISHABLE_KEY are required for a build (the release gate). ' +
      'Put the two public client identifiers in .env.local (see CLAUDE.md "Checks and deploy").'
  );
}
const releaseChannel = process.env.DOCS_RELEASE_CHANNEL === 'test' ? 'test' : 'production';
/* The release-notes signup in the footer (D90): the FilesHub list, its subscribe-only browser key (FilesHub key
   92, a public client identifier) and an optional Turnstile site key. Without the first two the footer has no
   signup row, so a production build needs both. */
const newsletterListId = process.env.DOCS_NEWSLETTER_LIST_ID?.trim() ?? '';
const newsletterKey = process.env.DOCS_FILESHUB_NEWSLETTER_KEY?.trim() ?? '';
const turnstileSiteKey = process.env.DOCS_TURNSTILE_SITE_KEY?.trim() ?? '';
// 🔴 A build without them drops the signup from every page and still passes: the 2026-11-14 publish from a
// machine whose .env.local held only the release-gate pair shipped the docs without it. Refuse to build.
if (process.env.NODE_ENV === 'production' && (!newsletterListId || !newsletterKey)) {
  throw new Error(
    'DOCS_NEWSLETTER_LIST_ID and DOCS_FILESHUB_NEWSLETTER_KEY are required for a build (the footer signup). ' +
      'Put the two public client identifiers in .env.local (see CLAUDE.md "Checks and deploy").'
  );
}

// Analytics are env-gated: an absent key means the provider is skipped
// entirely, so a clone with no secrets still builds. Never inline a real key.
const gaMeasurementId = process.env.GA_MEASUREMENT_ID?.trim();

const config: Config = {
  title: 'windowsweep',
  tagline:
    'Windows cleanup CLI: dry-run first, personal files chosen row by row, zero install via npx.',
  favicon: 'img/favicon.svg',

  url: SITE_URL,
  baseUrl: '/',

  organizationName: 'aoneahsan',
  projectName: 'windowsweep-docs',

  customFields: {
    releaseVersion: TOOL_VERSION,
    releaseChannel,
    supabaseUrl,
    supabasePublishableKey,
    newsletterListId,
    newsletterKey,
    turnstileSiteKey,
  },

  // The build IS the link checker. Anything broken fails CI rather than
  // shipping a dead link to a page about deleting files.
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  // SEO + AI-citability head tags. The JSON-LD payloads let Google Rich
  // Results, Perplexity, ChatGPT and Claude extract structured entity data
  // when citing this documentation.
  // 🔴 NOTHING PAGE-SPECIFIC GOES IN HERE. Every entry is emitted on EVERY page.
  // A hardcoded `rel="canonical"` pointing at `${SITE_URL}/` used to sit at the top of
  // this array. Docusaurus already emits a correct PER-PAGE canonical (react-helmet,
  // `data-rh="true"`) from `url` + `baseUrl`, so the hardcoded one was a second, wrong
  // canonical on all 50 non-home pages - each of them declaring the front page as its
  // canonical version, i.e. telling search engines the whole site is duplicates of `/`.
  // Measured 2026-09-07: 51 of 51 pages carried both tags. Do not re-add it.
  headTags: [
    {
      tagName: 'meta',
      attributes: { name: 'referrer', content: 'strict-origin-when-cross-origin' },
    },
    {
      tagName: 'meta',
      attributes: {
        'http-equiv': 'Content-Security-Policy',
        content: [
          "default-src 'self'",
          "base-uri 'self'",
          "object-src 'none'",
          "form-action 'self'",
          "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://challenges.cloudflare.com",
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data: blob: https:",
          "font-src 'self' data:",
          "worker-src 'self' blob:",
          'frame-src https://challenges.cloudflare.com',
          [
            "connect-src 'self'",
            ...(supabaseUrl
              ? [
                  new URL(supabaseUrl).origin,
                  new URL(supabaseUrl).origin.replace(/^https:/, 'wss:'),
                ]
              : []),
            'https://fileshub.zaions.com',
            'https://*.google-analytics.com',
            'https://*.analytics.google.com',
            'https://www.googletagmanager.com',
          ].join(' '),
        ].join('; '),
      },
    },
    {
      tagName: 'meta',
      attributes: { name: 'application-name', content: 'windowsweep Docs' },
    },
    {
      tagName: 'meta',
      attributes: { name: 'apple-mobile-web-app-title', content: 'windowsweep' },
    },
    {
      tagName: 'meta',
      attributes: { name: 'theme-color', content: '#4d7c0f' },
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': publisherGraph(SITE_URL, TOOL_VERSION),
      }),
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // GitHub Pages serves `x/index.html` at `/x/` and 301s `/x` to it; with `false` it served `x.html` at `/x` and
  // answered `/x/` with a 404 (SA-P26, owner decision 2026-11-27). Canonicals, sitemap.xml and links follow.
  trailingSlash: true,

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  themes: [
    '@docusaurus/theme-mermaid',
    [
      // Offline/local search — no third-party service, no API key, nothing to
      // leak from a public repo.
      // The package name, never require.resolve(): Docusaurus ships the site config to the browser, and a resolved
      // path would publish this machine's folders in main.js (the site-pages gate fails the build if it does).
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexDocs: true,
        indexBlog: HAS_POSTS,
        blogRouteBasePath: BLOG_PATH,
        docsRouteBasePath: '/',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // `docs/` is BOTH the published content dir and the home of the
          // fixed-path internal file docs/MANUAL-TASKS.md. Keep the path (the
          // global rule fixes it) but never publish it — this repo is public.
          // NOTE: `exclude` REPLACES the plugin defaults, so they are restated.
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            'MANUAL-TASKS.md',
            'PACKAGES.md',
            // docs/PENDING-MIRROR-<version>.md holds replacement lines staged for a release that has
            // not shipped yet. Same problem as MANUAL-TASKS.md: it sits under docs/, so without this
            // entry it would publish as a page announcing a version that does not exist.
            'PENDING-MIRROR-*.md',
            // docs/story/ (the Story Bible, voice fingerprint, content map, decision log and
            // drafts) is internal working material for the storytelling system. It sits under
            // docs/ like MANUAL-TASKS.md does, so without this entry it would ship as public
            // pages. See ~/.claude/rules/storytelling-content.md.
            'story/**',
            // docs/search-consoles/ is the fleet's fixed-path record of search-console work, never a page.
            'search-consoles/**',
          ],
          routeBasePath: '/',
          editUrl: 'https://github.com/aoneahsan/windowsweep-docs/edit/main/',
          showLastUpdateTime: true,
          breadcrumbs: true,
          // Every table sits in a labelled, keyboard-focusable scroll region (F-EXP-006).
          rehypePlugins: [rehypeTableScroll, rehypeThirdPartyLinks],
        },
        blog: HAS_POSTS && {
          path: 'blog',
          routeBasePath: BLOG_PATH.slice(1),
          blogTitle: BLOG_TITLE,
          blogDescription: BLOG_DESCRIPTION,
          blogSidebarTitle: 'Recent posts',
          blogSidebarCount: 10,
          postsPerPage: 10,
          showReadingTime: false,
          // A post's last update comes from git, like a doc's: shown under the post, and its sitemap lastmod.
          showLastUpdateTime: true,
          showLastUpdateAuthor: false,
          // 🔴 No author or tag pages (SA-P32, owner 2026-11-27): an authors.yml always generates /blog/authors,
          // so a post names the team inline (`authors: { name: The windowsweep team, url: … }`) and there is no
          // authors.yml; with no tags file, an inline tag fails the build, so no /blog/tags page can appear.
          onInlineAuthors: 'ignore',
          onInlineTags: 'throw',
          onUntruncatedBlogPosts: 'throw',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
            title: BLOG_TITLE,
            description: BLOG_DESCRIPTION,
            copyright: 'Made by the windowsweep team.',
            language: 'en-GB',
          },
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        // Google ignores changefreq and priority, so neither is emitted. lastmod is the day each
        // page's words last changed, and /search and the tag listings (noindex) stay out - see
        // createSitemapItems in plugins/site-pages.ts.
        sitemap: {
          changefreq: null,
          priority: null,
          lastmod: 'date',
          // The blog's tag, author, archive and later list pages only repeat its posts; each post is listed once.
          // Each pattern in both forms: with trailingSlash the routes end in `/` (SA-P26 switch trap).
          ignorePatterns: [
            '/tags',
            '/tags/',
            '/tags/**',
            '/search',
            '/search/',
            '/search/**',
            '/blog/tags/**',
            '/blog/authors/**',
            '/blog/archive',
            '/blog/archive/',
            '/blog/page/**',
          ],
          createSitemapItems,
        },
        ...(gaMeasurementId ? { gtag: { trackingID: gaMeasurementId, anonymizeIP: true } } : {}),
      } satisfies Preset.Options,
    ],
  ],

  // /sitemap, /feed, /feed.xml, the 404 page's head and the noindex check on utility pages.
  clientModules: [
    './src/clientModules/quietPrefetch.ts',
    './src/clientModules/wholePageForLinks.ts',
  ],
  plugins: [
    reactApart,
    noGlobalHighlighter,
    './plugins/site-pages.ts',
    './plugins/worker-fingerprint.ts',
    ['./plugins/discovery-facts.ts', { version: TOOL_VERSION }],
    // FAQPage JSON-LD read off the built pages whose questions a reader sees (SA-P30).
    faqSchema,
    // The retired tag pages' addresses lead to the page each topic is about (SA-P31/P32).
    ['@docusaurus/plugin-client-redirects', { redirects: seoRedirects(SITE_DIR) }],
  ],

  themeConfig: {
    // Most social scrapers ignore SVG, so the card was effectively missing. The SVG stays the
    // master and this PNG is a re-runnable 1200x630 export of it - re-export whenever the master changes.
    image: 'img/social-card.png',
    metadata: [
      { name: 'yandex-verification', content: 'bfb02722189028cf' },
      {
        name: 'description',
        content:
          'Documentation for windowsweep — a Windows PowerShell CLI that reclaims disk space by pruning regenerable caches (yarn, npm, pnpm, browsers, editors, Docker, Gradle, Cypress, Playwright, Android AVDs, stale node_modules) behind one deletion chokepoint and an idle gate.',
      },
      {
        name: 'keywords',
        content:
          'windows cleanup, free disk space windows, clear yarn cache, clear npm cache, delete node_modules, windows disk full, windows temp files cleanup, powershell cleanup script, safe disk cleanup, windows cache cleaner cli, windows update cache cleanup',
      },
      { name: 'author', content: 'The windowsweep team' },
      {
        name: 'robots',
        content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'windowsweep Docs' },
      { property: 'og:locale', content: 'en_GB' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'article:author', content: 'The windowsweep team' },
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    navbar: {
      title: 'windowsweep',
      logo: {
        alt: 'windowsweep logo',
        src: 'img/logo.svg',
        // the header's mark in each appearance's page ink, as windowsweep.aoneahsan.com draws it
        srcDark: 'img/logo-dark.svg',
        width: 32,
        height: 32,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'mainSidebar',
          position: 'left',
          label: 'Docs',
        },
        { to: '/safety-model', label: 'Safety model', position: 'left' },
        { to: '/quick-start', label: 'Quick start', position: 'left' },
        { to: '/cli-reference', label: 'CLI', position: 'left' },
        ...(HAS_POSTS ? [{ to: BLOG_PATH, label: 'Blog', position: 'left' as const }] : []),
        { to: '/changelog', label: 'Changelog', position: 'right' },
        {
          // Every released surface, from src/data/platforms.ts (the website is one of them).
          type: 'dropdown',
          label: 'Get windowsweep',
          position: 'right',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({ label: platform.name, href: platform.href })),
            { label: 'All apps', to: '/apps' },
          ],
        },
        {
          href: 'https://github.com/aoneahsan/windowsweep',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get windowsweep',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({ label: platform.name, href: platform.href })),
            { label: 'All apps', to: '/apps' },
          ],
        },
        {
          title: 'Start here',
          items: [
            { label: 'Introduction', to: '/' },
            { label: 'Safety model', to: '/safety-model' },
            { label: 'Quick start', to: '/quick-start' },
            { label: 'Installation', to: '/installation' },
          ],
        },
        {
          title: 'Reference',
          items: [
            { label: 'CLI reference', to: '/cli-reference' },
            { label: 'Sections 0-32', to: '/sections' },
            { label: 'Reports and logs', to: '/reports-and-logs' },
            { label: 'Changelog', to: '/changelog' },
          ],
        },
        {
          title: 'Project',
          items: [
            { label: 'Source (GitHub)', href: 'https://github.com/aoneahsan/windowsweep' },
            { label: 'npm package', href: 'https://www.npmjs.com/package/windowsweep' },
            { label: 'Report an issue', href: 'https://github.com/aoneahsan/windowsweep/issues' },
            // The product's own page on its maker's site.
            {
              label: 'The windowsweep project page',
              href: 'https://aoneahsan.com/projects/com.aoneahsan.windowsweep',
            },
          ],
        },
        {
          title: 'The windowsweep team',
          items: [
            { label: 'About the team', to: '/about' },
            { label: 'About the developer', to: '/about-developer' },
            { label: 'White-label & licensing', to: '/white-label' },
            { label: 'Contact', href: 'https://windowsweep.aoneahsan.com/contact' },
            { label: 'More from Zaions', to: '/ecosystem' },
          ],
        },
        {
          title: 'Find everything',
          items: [
            ...(HAS_POSTS ? [{ label: 'Blog', to: BLOG_PATH }] : []),
            { label: 'Sitemap', to: '/sitemap' },
            { label: 'Release feed', to: '/feed' },
            // feed.xml is written after the build, where the link checker cannot see it, so it and
            // llms.txt are linked by their absolute URLs.
            { label: 'RSS (feed.xml)', href: `${SITE_URL}/feed.xml` },
            { label: 'llms.txt', href: `${SITE_URL}/llms.txt` },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} windowsweep. Built with Docusaurus. windowsweep is MIT-licensed and provided without warranty — it deletes files.<br />windowsweep — developed with love by the <a href="https://zaions.com" target="_blank" rel="noopener">Zaions team</a>, founded by <a href="https://aoneahsan.com" target="_blank" rel="noopener">Ahsan Mahmood</a>.`,
    },
    prism: {
      theme: lightCodeTheme,
      darkTheme: darkCodeTheme,
      additionalLanguages: ['powershell', 'json', 'diff', 'bash'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
