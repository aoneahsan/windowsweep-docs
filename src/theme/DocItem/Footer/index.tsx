import type { ReactNode } from 'react';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import Footer from '@theme-original/DocItem/Footer';
import RelatedPages from '@site/src/components/RelatedPages';
import { RELATED } from '@site/src/data/related';

/** The theme's line under a page (edit link, last update), with the page's "Read next" list above it. */
export default function DocItemFooter(): ReactNode {
  const pages = RELATED[useDoc().metadata.id];
  return (
    <>
      {pages ? <RelatedPages pages={pages} /> : null}
      <Footer />
    </>
  );
}
