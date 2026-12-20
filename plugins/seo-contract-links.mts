/**
 * The contract's checks on links and on facts about other products: the "More from Zaions" band and
 * `/ecosystem/` (followed links, the maker's order, never windowsweep itself), the compare guides (every fact
 * dated, sourced and read from `src/data/competitors.json`), and two ways into every page.
 */
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import type { Comparison } from './comparison-data.mts';
import { hiddenWords, mainOf, textOf } from './seo-contract-html.mts';

export type Product = {
  id: string;
  name: string;
  kind: string;
  url: string;
  mainOrder: number | null;
  line: string;
};
/** Every built page that is neither a redirect nor a utility page, by route (`/`, `/faq/`). */
export type Pages = ReadonlyMap<string, string>;

const PROJECT_PAGE = 'https://aoneahsan.com/projects/com.aoneahsan.windowsweep';

const anchors = (html: string): { href: string; rel: string }[] =>
  [...html.matchAll(/<a\s[^>]*>/g)].map(([tag]) => ({
    href: (/\shref="([^"]*)"/.exec(tag)?.[1] ?? '').replace(/&amp;/g, '&'),
    rel: /\srel="([^"]*)"/.exec(tag)?.[1] ?? '',
  }));

/** The band on one page: the main products, in order, followed, readable without a script. */
function bandProblems(html: string, main: readonly Product[]): string[] {
  const start = html.indexOf('data-showcase="more-from-zaions"');
  if (start < 0) return ['no "More from Zaions" band'];
  const band = html.slice(start, html.indexOf('</section>', start));
  const links = anchors(band).filter(({ href }) => href.startsWith('https://'));
  const problems: string[] = [];
  if (links.map(({ href }) => href).join() !== main.map(({ url }) => url).join())
    problems.push('the band does not link the main products in order');
  if (links.some(({ rel }) => /nofollow|ugc|sponsored/.test(rel)))
    problems.push('the band has a link that is not followed');
  const words = textOf(band);
  if (main.some(({ line }) => !words.includes(textOf(line))))
    problems.push("a product's line is missing");
  if (hiddenWords(band).length) problems.push('the band hides words');
  return problems;
}

function ecosystemProblems(
  html: string,
  nodes: readonly Record<string, unknown>[],
  all: readonly Product[]
): string[] {
  const problems: string[] = [];
  const list = nodes.find((node) => node['@type'] === 'CollectionPage')?.mainEntity as
    { itemListElement?: { item?: { '@type'?: string; url?: string } }[] } | undefined;
  const listed = (list?.itemListElement ?? []).map(({ item }) => `${item?.['@type']} ${item?.url}`);
  const expected = all.map(
    ({ kind, url }) => `${kind === 'Developer' ? 'WebSite' : 'SoftwareApplication'} ${url}`
  );
  if (listed.join() !== expected.join()) problems.push('the ItemList is not the product list');
  const main = mainOf(html);
  const links = new Map(anchors(main).map(({ href, rel }) => [href, rel]));
  for (const { name, url, line } of all) {
    if (!links.has(url)) problems.push(`no link to ${name}`);
    else if (/nofollow|ugc|sponsored/.test(links.get(url) ?? ''))
      problems.push(`${name}'s link is not followed`);
    if (!textOf(main).includes(textOf(line))) problems.push(`${name} has no line`);
  }
  return problems;
}

/**
 * The band, `/ecosystem/` and the project page link, over every page.
 *
 * @param pages - the built pages
 * @param nodesOf - a page's JSON-LD nodes
 * @param products - `src/data/ecosystem.json`'s products
 */
export function showcaseProblems(
  pages: Pages,
  nodesOf: (html: string) => Record<string, unknown>[],
  products: readonly Product[]
): string[] {
  const main = products.filter(({ mainOrder }) => mainOrder !== null);
  const order = main.map(({ mainOrder }) => mainOrder ?? 0);
  const problems: string[] = [];
  if (products.some(({ id }) => id === 'windowsweep')) problems.push('windowsweep lists itself');
  if (order.join() !== [...order].sort((a, b) => a - b).join())
    problems.push('ecosystem.json is not in mainOrder');
  for (const [route, html] of pages) {
    const found =
      route === '/ecosystem/'
        ? ecosystemProblems(html, nodesOf(html), products)
        : bandProblems(html, main);
    const project = anchors(html).find(({ href }) => href === PROJECT_PAGE);
    if (!project || project.rel.includes('nofollow')) found.push('no followed project page link');
    problems.push(...found.map((problem) => `${route}: ${problem}`));
  }
  if (!pages.has('/ecosystem/')) problems.push('/ecosystem/ was not built');
  return problems;
}

/** A price, a date or an outside address typed into a guide, which a refresh of the data would miss. */
const TYPED_FACT =
  /\$\d|\b(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{4}\b|\b\d{4}-\d{2}-\d{2}\b|https:\/\/(?!windowsweep\.aoneahsan\.com)\S+/;

/**
 * The compare guides: one per tool in the data, its facts on the page with their dates and sources, no ranking
 * credit to the makers, and no fact typed into the Markdown.
 */
export function compareProblems(pages: Pages, data: Comparison, guidesDir: string): string[] {
  const problems: string[] = [];
  for (const rival of data.competitors) {
    const route = `/compare/${rival.slug}/`;
    const main = mainOf(pages.get(route) ?? '');
    const words = textOf(main);
    const links = anchors(main);
    const need = (present: boolean, what: string): void => {
      if (!present) problems.push(`${route}: ${what}`);
    };
    need(words.includes(textOf(rival.whatItIs)), 'does not say what the tool is');
    need(words.includes(rival.strongerThere), 'does not say who should pick it');
    need(words.includes(rival.strongerHere), 'does not say who should pick windowsweep');
    need(main.includes(`<time datetime="${rival.lastChecked}"`), 'no visible checked date');
    for (const { plan, source } of rival.prices) {
      need(words.includes(plan), `the ${plan} price is missing`);
      need(
        links.some(({ href }) => href === source),
        `the ${plan} price has no source`
      );
    }
    for (const { href, rel } of links)
      if (
        /^https:/.test(href) &&
        !/^https:\/\/(?:[a-z-]+\.)?(?:aoneahsan\.com|github\.com\/aoneahsan)/.test(href)
      )
        need(rel.includes('nofollow'), `${href} is followed`);
  }
  const guides = readdirSync(guidesDir).filter((file) => file.endsWith('.md'));
  const known = new Set(['index.md', ...data.competitors.map(({ slug }) => `${slug}.md`)]);
  for (const file of guides) {
    if (!known.has(file)) problems.push(`docs/compare/${file}: no such tool in the data`);
    readFileSync(path.join(guidesDir, file), 'utf8')
      .split('\n')
      .forEach((line, index) => {
        const typed = TYPED_FACT.exec(line)?.[0];
        if (typed)
          problems.push(
            `docs/compare/${file}:${index + 1}: "${typed}" is typed, not read from the data`
          );
      });
  }
  return problems;
}

/**
 * Pages fewer than two other pages link to in their own text. Menus, the sidebar, the footer and the band do not
 * count: they say a page exists, not when to read it.
 */
export function inboundProblems(pages: Pages): string[] {
  const inbound = new Map([...pages.keys()].map((route) => [route, new Set<string>()]));
  for (const [route, html] of pages) {
    const main = mainOf(html).replace(
      /<nav[^>]*(?:pagination-nav|theme-doc-breadcrumbs)[\s\S]*?<\/nav>/g,
      ''
    );
    for (const { href } of anchors(main)) {
      const target = href.replace(/[#?].*$/, '').replace(/\/?$/, '/');
      if (target !== route) inbound.get(target)?.add(route);
    }
  }
  return [...inbound]
    .filter(([route, from]) => route !== '/' && from.size < 2)
    .map(([route, from]) => `${route}: ${from.size} page(s) link to it, not two`);
}
