import type { Comparison } from '@site/plugins/comparison-data.mts';
import data from './competitors.json';

/** The compare guides' facts, as `plugins/comparison-data.mts` copied them from the website's data file. */
export const COMPARISON: Comparison = data;
export type Rival = Comparison['competitors'][number];

/**
 * @param slug - the tool's slug, which is also its guide's file name
 * @returns that tool's facts; an unknown slug fails the build
 */
export function rivalOf(slug: string): Rival {
  const rival = COMPARISON.competitors.find((entry) => entry.slug === slug);
  if (!rival) throw new Error(`No tool "${slug}" in src/data/competitors.json`);
  return rival;
}

/** `2026-11-07` as "7 November 2026". */
export const longDate = (day: string): string =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
