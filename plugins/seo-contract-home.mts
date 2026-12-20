/**
 * The docs home's part of the SEO contract (windowsweep-docs#1, the home boxes): a home of its own, not a second
 * copy of the product's. It checks the introduction's length, "Start here", "Popular guides", the visible
 * questions against FAQPage, the last-updated date, the links to the product, and that nothing is hidden.
 */
import { hiddenWords, mainOf, textOf, underHeading, wordCount } from './seo-contract-html.mts';

const PRODUCT = 'https://windowsweep.aoneahsan.com';

type Question = { name?: string; acceptedAnswer?: { text?: string } };
type Expected = {
  /** Every JSON-LD node in the page. */
  readonly nodes: readonly Record<string, unknown>[];
  /** The version the site is built for; the home names it. */
  readonly version: string;
};

const items = (html: string): number => html.match(/<li[\s>]/g)?.length ?? 0;

/**
 * Checks the built docs home.
 *
 * @param html - build/index.html, its attribute quotes restored
 * @param expected - the page's JSON-LD and the site's version
 * @returns the problems found
 */
export function homeProblems(html: string, { nodes, version }: Expected): string[] {
  const problems: string[] = [];
  const main = mainOf(html);
  const within = (what: string, count: number, low: number, high: number): void => {
    if (count < low || count > high) problems.push(`${what}: ${count}, not ${low} to ${high}`);
  };
  const intro = main.slice(main.indexOf('</h1>') + 5, main.search(/<h2[\s>]/));
  within('words in the introduction', wordCount(intro), 150, 250);
  within('"Start here" steps', items(underHeading(main, 'start-here')), 3, 5);
  within('"Popular guides" links', items(underHeading(main, 'popular-guides')), 8, 12);
  const faq = underHeading(main, 'questions-before-a-first-run');
  const shown = [...faq.matchAll(/<p><strong>([^<]+\?)<\/strong>([\s\S]*?)<\/p>/g)].map(
    ([, question = '', answer = '']) => [textOf(question), textOf(answer)]
  );
  within('visible questions', shown.length, 4, 6);
  const marked = (
    (nodes.find((node) => node['@type'] === 'FAQPage')?.mainEntity as Question[] | undefined) ?? []
  ).map((question) => [question.name, question.acceptedAnswer?.text]);
  if (JSON.stringify(marked) !== JSON.stringify(shown))
    problems.push('FAQPage is not the visible questions and answers, word for word');
  if (!/Last updated on \w{3} \d{1,2}, \d{4}/.test(textOf(html)))
    problems.push('no visible last-updated date');
  if (!textOf(main).includes(`Version ${version} `)) problems.push(`does not name ${version}`);
  for (const path of ['/', '/pricing', '/download'])
    if (!main.includes(`href="${PRODUCT}${path}"`)) problems.push(`no link to ${PRODUCT}${path}`);
  if (wordCount(main) < 500) problems.push(`${wordCount(main)} words, under 500`);
  const offer = nodes.find(
    (node) => node['@type'] === 'SoftwareApplication' && node.offers !== undefined
  )?.offers as { price?: string } | undefined;
  if (offer?.price !== '0' || !/command line is free/.test(textOf(main)))
    problems.push('the free command line is not both offered in JSON-LD and said on the page');
  for (const words of hiddenWords(main)) problems.push(`words a reader cannot see: "${words}"`);
  return problems.map((problem) => `index.html: ${problem}`);
}
