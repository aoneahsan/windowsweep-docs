/**
 * The facts the compare guides print, taken from the website's comparison data file. `yarn build` runs this
 * first: with the website checked out beside these docs it rewrites `src/data/competitors.json` from that file,
 * so a refresh there plus a rebuild here updates every guide. Without it, the committed copy is built as it is.
 *
 * Only what a guide prints is copied. The website's file also holds its own change log and the evidence notes
 * behind windowsweep's answers; both stay there. The result is checked before it is written, so a half-finished
 * refresh stops the build instead of publishing an undated or unsourced fact.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

type Feature = { status: string; source?: string; checkedOn?: string; note?: string };
type Price = {
  plan: string;
  amount: number | null;
  currency: string;
  period: string;
  note?: string;
  source: string;
  checkedOn: string;
};
type Rival = {
  slug: string;
  name: string;
  officialUrl: string;
  whatItIs: string;
  lastChecked: string;
  prices: Price[];
  features: Record<string, Feature>;
  strongerThere: string;
  strongerHere: string;
};
export type Comparison = {
  lastChecked: string;
  features: { key: string; label: string }[];
  ours: Record<string, string>;
  competitors: Rival[];
};
type Source = Omit<Comparison, 'ours'> & { ours: { features: Record<string, Feature> } };

const STATUSES = new Set(['yes', 'no', 'partial', 'not-stated']);
const PERIODS = new Set(['month', 'year', 'one-time']);
const isDay = (value: unknown): boolean => /^\d{4}-\d{2}-\d{2}$/.test(String(value));
const isHttps = (value: unknown): boolean => /^https:\/\/\S+$/.test(String(value));

/**
 * Everything wrong with a comparison file that a reader could be misled by.
 *
 * @param data - the copy the guides read
 * @returns the problems found, empty when every fact is dated, sourced and complete
 */
export function comparisonProblems(data: Comparison): string[] {
  const problems: string[] = [];
  const today = new Date().toISOString().slice(0, 10);
  const dated = (day: string, where: string): void => {
    if (!isDay(day) || day > today) problems.push(`${where}: "${day}" is not a past date`);
  };
  dated(data.lastChecked, 'the file');
  for (const { key } of data.features)
    if (!STATUSES.has(data.ours[key] ?? '')) problems.push(`windowsweep: no answer for "${key}"`);
  for (const rival of data.competitors) {
    dated(rival.lastChecked, rival.slug);
    for (const field of ['name', 'whatItIs', 'strongerThere', 'strongerHere'] as const)
      if (!rival[field]) problems.push(`${rival.slug}: no ${field}`);
    if (!isHttps(rival.officialUrl)) problems.push(`${rival.slug}: no official URL`);
    if (rival.prices.length === 0) problems.push(`${rival.slug}: no price row`);
    for (const price of rival.prices) {
      dated(price.checkedOn, `${rival.slug}, ${price.plan}`);
      if (!isHttps(price.source)) problems.push(`${rival.slug}, ${price.plan}: no source`);
      if (price.currency !== 'USD' || !PERIODS.has(price.period))
        problems.push(`${rival.slug}, ${price.plan}: ${price.currency} a ${price.period} is new`);
    }
    for (const { key } of data.features) {
      const feature = rival.features[key];
      if (!feature || !STATUSES.has(feature.status))
        problems.push(`${rival.slug}: no answer for "${key}"`);
      else if (feature.status !== 'not-stated' && !isHttps(feature.source))
        problems.push(`${rival.slug}: "${key}" has no source`);
    }
  }
  return problems;
}

/** The printable part of the website's file. */
function printable(source: Source): Comparison {
  return {
    lastChecked: source.lastChecked,
    features: source.features.map(({ key, label }) => ({ key, label })),
    ours: Object.fromEntries(
      source.features.map(({ key }) => [key, source.ours.features[key]?.status])
    ),
    competitors: source.competitors.map((rival) => ({
      slug: rival.slug,
      name: rival.name,
      officialUrl: rival.officialUrl,
      whatItIs: rival.whatItIs,
      lastChecked: rival.lastChecked,
      prices: rival.prices.map(
        ({ plan, amount, currency, period, note, source: from, checkedOn }) => ({
          plan,
          amount,
          currency,
          period,
          ...(note ? { note } : {}),
          source: from,
          checkedOn,
        })
      ),
      features: Object.fromEntries(
        source.features.map(({ key }) => {
          const { status, source: from, checkedOn, note } = rival.features[key] ?? { status: '' };
          return [
            key,
            {
              status,
              ...(from ? { source: from } : {}),
              ...(checkedOn ? { checkedOn } : {}),
              ...(note ? { note } : {}),
            },
          ];
        })
      ),
      strongerThere: rival.strongerThere,
      strongerHere: rival.strongerHere,
    })),
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const siteDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
  const copy = path.join(siteDir, 'src', 'data', 'competitors.json');
  const website = path.join(
    siteDir,
    '..',
    'windowsweep-web',
    'docs',
    'comparison-hub',
    'competitors.json'
  );
  const fresh = existsSync(website);
  const data = fresh
    ? printable(JSON.parse(readFileSync(website, 'utf8')) as Source)
    : (JSON.parse(readFileSync(copy, 'utf8')) as Comparison);
  const problems = comparisonProblems(data);
  if (problems.length > 0) {
    process.stderr.write(
      `comparison-data: ${problems.length} problem(s)\n${problems.join('\n')}\n`
    );
    process.exit(1);
  }
  const text = `${JSON.stringify(data, null, 2)}\n`;
  if (fresh && (!existsSync(copy) || readFileSync(copy, 'utf8') !== text))
    writeFileSync(copy, text);
  process.stdout.write(
    `comparison-data: ${data.competitors.length} tools, checked ${data.lastChecked} (${fresh ? 'from the website' : 'committed copy'})\n`
  );
}
