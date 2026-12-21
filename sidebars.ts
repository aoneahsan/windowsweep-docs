import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

/**
 * Order mirrors how a destructive tool should be approached: understand what it removes and what the
 * developer question changes, learn to preview it, only then install and run it. Reference material,
 * recovery and history come after.
 *
 * A page that is not in this sidebar is effectively unreachable, so categories are updated in the SAME
 * change that adds a page.
 */
const sidebars: SidebarsConfig = {
  mainSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Before you delete anything',
      collapsed: false,
      items: ['safety-model', 'developer-mode'],
    },
    {
      type: 'category',
      label: 'Getting started',
      collapsed: false,
      items: ['installation', 'quick-start'],
    },
    // A second way to run the same engine, not a step in the command-line walkthrough - so it sits
    // on its own between getting started and the catalogue both surfaces share.
    'desktop',
    'sections',
    {
      type: 'category',
      label: 'Desktop account and updates',
      collapsed: true,
      items: ['plans', 'updates', 'legal-notice', 'desktop-tours'],
    },
    {
      type: 'category',
      label: 'Reference',
      collapsed: true,
      items: [
        'cli-reference',
        'profiles',
        'admin-and-elevation',
        'reports-and-logs',
        'ai-integration-guide',
      ],
    },
    {
      type: 'category',
      label: 'Moving to WindowSweep',
      collapsed: true,
      items: [
        'compare/index',
        'compare/ccleaner',
        'compare/bleachbit',
        'compare/wise-disk-cleaner',
        'compare/glary-utilities',
        'compare/microsoft-pc-manager',
        'compare/storage-sense',
        'compare/revo-uninstaller',
        'compare/advanced-systemcare',
        'compare/system-ninja',
        'compare/wiztree',
        'compare/treesize',
        'compare/bulk-crap-uninstaller',
        'compare/avast-cleanup',
      ],
    },
    {
      type: 'category',
      label: 'White-label & licensing',
      collapsed: true,
      items: [
        'white-label/index',
        'white-label/delivered',
        'white-label/setup',
        'white-label/updates',
        'white-label/verify',
        'white-label/faq',
      ],
    },
    'troubleshooting',
    'faq',
    'changelog',
    'about',
    'about-developer',
  ],
};

export default sidebars;
