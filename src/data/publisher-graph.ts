// The publisher entity on every page (owner decision 2026-11-27; windowsweep-docs#1 AEO, SA-P20/P30): the
// person behind the product and the Zaions organisation, the same `@id`s and values as aoneahsan.com,
// so answer engines join this site to them.
// The windowsweep team stays the visible author: its name is a footer column on every page and its
// url the team page, which names Zaions and Ahsan Mahmood (docs/about.md). The footer credits both on
// every page, so no node here describes an entity the reader cannot see.
export const PERSON_ID = 'https://aoneahsan.com/#person';
export const ZAIONS_ID = 'https://zaions.com/#organization';
const TEAM_ID = 'https://windowsweep.aoneahsan.com/#team';
export const SOFTWARE_ID = 'https://windowsweep.aoneahsan.com/#software';

/**
 * The JSON-LD graph in the head of every page.
 *
 * @param siteUrl - this docs host, without a trailing slash
 * @param toolVersion - the released engine version the docs describe
 */
export const publisherGraph = (siteUrl: string, toolVersion: string): object[] => [
  {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Ahsan Mahmood',
    alternateName: ['Ahsan', 'aoneahsan', 'a1ahsan', 'A1 Ahsan', 'AOne Ahsan'],
    url: 'https://aoneahsan.com',
    jobTitle: 'Founder and developer, Zaions',
    worksFor: { '@id': ZAIONS_ID },
    sameAs: [
      'https://aoneahsan.com',
      'https://zaions.com',
      'https://github.com/aoneahsan',
      'https://www.linkedin.com/in/aoneahsan',
      'https://www.npmjs.com/~aoneahsan',
      'https://www.upwork.com/freelancers/aoneahsan',
      'https://orcid.org/0009-0006-2311-8687',
    ],
  },
  {
    '@type': 'Organization',
    '@id': ZAIONS_ID,
    name: 'Zaions',
    alternateName: ['Zaions products', 'Zaions projects'],
    url: 'https://zaions.com',
    logo: 'https://zaions.com/assets/logos/zaions-mark.png',
    founder: { '@id': PERSON_ID },
    sameAs: ['https://zaions.com', 'https://github.com/aoneahsan'],
  },
  {
    '@type': 'Organization',
    '@id': TEAM_ID,
    name: 'The windowsweep team',
    url: `${siteUrl}/about/`,
    parentOrganization: { '@id': ZAIONS_ID },
    sameAs: [
      'https://github.com/aoneahsan/windowsweep',
      'https://www.npmjs.com/package/windowsweep',
    ],
  },
  {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: 'windowsweep Documentation',
    url: `${siteUrl}/`,
    description:
      'Documentation for windowsweep, a Windows command-line utility that clears regenerable caches and offers large or old files in Downloads and folders you add for individual Recycle Bin removal. Credentials and browser state remain protected.',
    inLanguage: 'en',
    publisher: { '@id': ZAIONS_ID },
    author: { '@id': PERSON_ID },
    about: { '@id': SOFTWARE_ID },
    license: 'https://opensource.org/licenses/MIT',
  },
  {
    // One entity across the site and the docs (search audit SA-WINDOWSWEEP-005, 2026-10-31): the same
    // `@id`, url, category and operating systems as the website's node. `offers` lives on the website's
    // /pricing node, generated from the plan rows, and is not repeated here. 🔴 `@type` is required on
    // every node (SA-WINDOWSWEEP-013); plugins/discovery-facts.ts fails the build without it.
    '@type': 'SoftwareApplication',
    '@id': SOFTWARE_ID,
    name: 'windowsweep',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Windows 10 (1809 and later), Windows 11',
    url: 'https://windowsweep.aoneahsan.com/',
    author: { '@id': TEAM_ID },
    publisher: { '@id': ZAIONS_ID },
    sameAs: [
      'https://github.com/aoneahsan/windowsweep',
      'https://www.npmjs.com/package/windowsweep',
    ],
    description:
      'Command-line disk and cache cleanup for Windows developers: a guided walkthrough, a read-only scan, a real dry-run, JSON reports, and an optional large or old file scanner with individual Recycle Bin removal.',
    softwareVersion: toolVersion,
    license: 'https://opensource.org/licenses/MIT',
  },
  {
    '@type': 'SoftwareSourceCode',
    '@id': 'https://github.com/aoneahsan/windowsweep#code',
    name: 'windowsweep',
    codeRepository: 'https://github.com/aoneahsan/windowsweep',
    programmingLanguage: 'PowerShell',
    runtimePlatform: 'Windows PowerShell 5.1 or PowerShell 7 on Windows 10 and 11',
    license: 'https://opensource.org/licenses/MIT',
    author: { '@id': TEAM_ID },
    targetProduct: { '@id': SOFTWARE_ID },
    description:
      'Windows PowerShell cleanup utility with a zero-dependency Node launcher. Prunes yarn/npm/pnpm/bun/deno/pip/NuGet/Cargo/Go caches, browser and editor caches, Docker layers, Android emulator images, Windows Update leftovers, stale node_modules and partial downloads — every deletion through one chokepoint with a declared root, an idle gate and a real dry-run.',
  },
];
