import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import { COMPARISON, longDate, rivalOf, type Rival } from '@site/src/data/comparison';

/*
 * The parts of a "Moving from ..." guide that state a fact about the other tool. Every one is read from
 * `src/data/competitors.json`; the guides' Markdown holds only what windowsweep does and the steps.
 */

interface RivalProps {
  /** The tool's slug in the data file. */
  readonly slug: string;
}

const STATUS_WORDS: Readonly<Record<string, string>> = {
  yes: 'Yes',
  no: 'No',
  partial: 'Partly',
  'not-stated': 'Not stated on the pages we checked',
};

const WEBSITE = 'https://windowsweep.aoneahsan.com';

function Day({ day }: { readonly day: string }): ReactNode {
  return <time dateTime={day}>{longDate(day)}</time>;
}

/** A link to another maker's page: a new tab, and no ranking credit. */
function TheirLink({
  href,
  label,
  children,
}: {
  readonly href: string;
  readonly label?: string;
  readonly children: ReactNode;
}): ReactNode {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow" aria-label={label}>
      {children}
    </a>
  );
}

/** The table, in the scroll region every Markdown table gets from `plugins/rehype-table-scroll.ts`. */
function Table({
  label,
  head,
  children,
}: {
  readonly label: string;
  readonly head: readonly string[];
  readonly children: ReactNode;
}): ReactNode {
  return (
    <div className="table-scroll" role="region" aria-label={label} tabIndex={0}>
      <table>
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

/** What the tool is, and the day its maker's pages were last read. */
export function RivalIntro({ slug }: RivalProps): ReactNode {
  const rival = rivalOf(slug);
  return (
    <p>
      <strong>{rival.name}:</strong> {rival.whatItIs} Last checked on its maker's own pages on{' '}
      <Day day={rival.lastChecked} />.
    </p>
  );
}

/** Who should pick which, both ways round. */
export function RivalChoice({ slug }: RivalProps): ReactNode {
  const rival = rivalOf(slug);
  return (
    <ul>
      <li>{rival.strongerThere}</li>
      <li>{rival.strongerHere}</li>
    </ul>
  );
}

function priceText({ amount, period }: Rival['prices'][number]): string {
  if (amount === null) return 'No separate price';
  const figure = `$${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
  if (amount === 0) return figure;
  return period === 'one-time' ? `${figure} once` : `${figure} a ${period}`;
}

/** The tool's prices, each with its terms, its source and the day it was read. */
export function RivalPrices({ slug }: RivalProps): ReactNode {
  const rival = rivalOf(slug);
  return (
    <>
      <p>
        Copied from the maker's pages. A price can change the day after it is read, so{' '}
        <TheirLink href={rival.officialUrl}>open {rival.name}'s site</TheirLink> before you decide.
      </p>
      <Table
        label={`${rival.name}'s prices`}
        head={['Plan', 'Price', 'Terms', 'Where it was read']}
      >
        {rival.prices.map((price) => (
          <tr key={price.plan}>
            <td>{price.plan}</td>
            <td>{priceText(price)}</td>
            <td>{price.note ?? 'None given'}</td>
            <td>
              <TheirLink
                href={price.source}
                label={`Source for ${price.plan} (opens in a new tab)`}
              >
                Source
              </TheirLink>
              , read <Day day={price.checkedOn} />
            </td>
          </tr>
        ))}
      </Table>
      <p>
        windowsweep's own prices, and how many real runs its Free plan allows, are on the{' '}
        <a href={`${WEBSITE}/pricing`}>pricing page</a>.
      </p>
    </>
  );
}

/** "Clears log files" as it reads after "whether it": "clears log files"; "Open source": "is open source". */
function asClause(label: string): string {
  const lower = label.charAt(0).toLowerCase() + label.slice(1);
  return /^(?:clears|finds|uninstalls|states)\b/.test(lower) ? lower : `is ${lower}`;
}

const inWords = (items: readonly string[], joiner: string): string =>
  items.length < 2
    ? (items[0] ?? '')
    : `${items.slice(0, -1).join(', ')} ${joiner} ${items.at(-1) ?? ''}`;

/**
 * The eight jobs every guide compares. A row is drawn for each one the maker's pages answer; the rest are named
 * in a sentence, because a page that doesn't mention something hasn't said no.
 */
export function RivalJobs({ slug }: RivalProps): ReactNode {
  const rival = rivalOf(slug);
  const isStated = (key: string): boolean => rival.features[key]?.status !== 'not-stated';
  const stated = COMPARISON.features.filter(({ key }) => isStated(key));
  const silent = COMPARISON.features.filter(({ key }) => !isStated(key));
  const oursNo = silent.filter(({ key }) => COMPARISON.ours[key] !== 'yes');
  const oursYes = silent.filter(({ key }) => COMPARISON.ours[key] === 'yes');
  return (
    <>
      <Table
        label={`What ${rival.name} and windowsweep each do`}
        head={['The job', rival.name, 'windowsweep']}
      >
        {stated.map(({ key, label }) => {
          const theirs = rival.features[key];
          return (
            <tr key={key}>
              <td>{label}</td>
              <td>
                {STATUS_WORDS[theirs?.status ?? '']}
                {theirs?.source ? (
                  <>
                    {' ('}
                    <TheirLink
                      href={theirs.source}
                      label={`Source: ${rival.name}, ${label} (opens in a new tab)`}
                    >
                      source
                    </TheirLink>
                    )
                  </>
                ) : null}
                {theirs?.note ? `. ${theirs.note}` : null}
              </td>
              <td>{STATUS_WORDS[COMPARISON.ours[key] ?? '']}</td>
            </tr>
          );
        })}
      </Table>
      {silent.length > 0 ? (
        <p>
          The pages we read did not say whether {rival.name}{' '}
          {inWords(
            silent.map(({ label }) => asClause(label)),
            'or'
          )}
          . That leaves the question open; it is not a no.
          {oursYes.length > 0
            ? ` For windowsweep, the answer to ${oursYes.length === silent.length ? (silent.length === 1 ? 'it' : 'each of them') : `${oursYes.length} of those ${silent.length}`} is yes.`
            : null}
          {oursNo.length > 0
            ? ` windowsweep has no section that ${inWords(
                oursNo.map(({ label }) => asClause(label)),
                'or'
              )}.`
            : null}
        </p>
      ) : null}
      <p>
        The website sets the same facts side by side:{' '}
        <a href={`${WEBSITE}/compare/${rival.slug}`}>{rival.name} and windowsweep</a>.
      </p>
    </>
  );
}

/** Every guide, listed from the data, so a tool added there cannot be missing here. */
export function RivalIndex(): ReactNode {
  return (
    <Table label="The guides" head={['Moving from', 'What it is', 'Last checked']}>
      {COMPARISON.competitors.map((rival) => (
        <tr key={rival.slug}>
          <td>
            <Link to={`/compare/${rival.slug}`}>{rival.name}</Link>
          </td>
          <td>{rival.whatItIs}</td>
          <td>
            <Day day={rival.lastChecked} />
          </td>
        </tr>
      ))}
    </Table>
  );
}
