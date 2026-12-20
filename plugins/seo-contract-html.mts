/**
 * Reading the built pages: the few helpers `seo-contract.mts` and its two halves share. The production build
 * drops attribute quotes where it can, so every page is read through {@link quoted} first.
 */

const VOID = new Set(
  'area base br col embed hr img input link meta source track wbr path circle rect'.split(' ')
);

/** Puts back the attribute quotes the minifier dropped, so one pattern reads every page. */
export const quoted = (html: string): string =>
  html.replace(/<[a-zA-Z][^>]*>/g, (tag) =>
    tag.replace(/(\s[a-zA-Z:-]+)=([^\s"'>=`]+)/g, '$1="$2"')
  );

const decode = (text: string): string =>
  text
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

/** The words of a fragment: tags and comments out, entities decoded, whitespace folded. */
export const textOf = (html: string): string =>
  decode(
    html
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, ' ')
      .replace(/<a[^>]*class="hash-link[^>]*>[\s\S]*?<\/a>/g, '')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\u200b/g, '')
    .replace(/\s+/g, ' ')
    .replace(/ ([.,;:!?)])/g, '$1')
    .trim();

export const wordCount = (html: string): number => textOf(html).split(' ').filter(Boolean).length;

/** The page's own content: from the article (or `<main>`) to the "More from Zaions" band or the footer. */
export function mainOf(html: string): string {
  const start = Math.max(html.indexOf('<article'), html.indexOf('<main'));
  const ends = ['data-showcase="more-from-zaions"', '<footer class="theme-layout-footer']
    .map((mark) => html.indexOf(mark, start))
    .filter((at) => at > start);
  return start < 0 ? '' : html.slice(start, ends.length ? Math.min(...ends) : undefined);
}

/** What stands under a level-two heading, up to the next one. */
export function underHeading(html: string, id: string): string {
  const start = html.search(new RegExp(`<h2[^>]*\\sid="${id}"`));
  if (start < 0) return '';
  const rest = html.slice(start + 3);
  const end = rest.search(/<h2[\s>]|<nav[\s>]|<footer[\s>]/);
  return rest.slice(rest.indexOf('</h2>') + 5, end < 0 ? undefined : end);
}

/**
 * Words a person cannot see when the page opens: inside `<noscript>`, `<template>`, `hidden`, `inert` or a
 * closed `<details>`.
 *
 * @param html - a fragment of a built page, quoted
 * @returns up to five offending snippets
 */
export function hiddenWords(html: string): string[] {
  const open: { tag: string; hides: boolean }[] = [];
  const found: string[] = [];
  const pieces = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9-]*)([^>]*?)(\/?)>|([^<]+)/g);
  for (const [, closing, rawTag = '', attributes = '', selfClosed, chunk] of pieces) {
    if (chunk !== undefined) {
      const words = chunk.replace(/\u200b/g, '').trim();
      if (words && open.some((entry) => entry.hides) && found.length < 5)
        found.push(words.slice(0, 60));
      continue;
    }
    const tag = rawTag.toLowerCase();
    if (closing) {
      const at = open.map((entry) => entry.tag).lastIndexOf(tag);
      if (at >= 0) open.length = at;
    } else if (!VOID.has(tag) && !selfClosed) {
      const closedDetails = tag === 'details' && !/\sopen(?:[\s=]|$)/.test(attributes);
      const hides =
        tag === 'noscript' ||
        tag === 'template' ||
        closedDetails ||
        /\s(?:hidden|inert)(?:[\s=]|$)/.test(attributes);
      open.push({ tag, hides });
    }
  }
  return found;
}
