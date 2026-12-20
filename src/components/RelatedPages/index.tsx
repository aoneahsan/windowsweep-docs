import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import type { RelatedPage } from '@site/src/data/related';
import styles from './styles.module.css';

/** A label's `code` spans, drawn as code. */
const words = (label: string): ReactNode[] =>
  label.split('`').map((part, index) => (index % 2 === 1 ? <code key={part}>{part}</code> : part));

/** "Read next": where a page's reader is likely to go, under the text and above its edit line. */
export default function RelatedPages({
  pages,
}: {
  readonly pages: readonly RelatedPage[];
}): ReactNode {
  return (
    <nav className={styles.related} aria-labelledby="read-next">
      <Heading as="h2" id="read-next" className={styles.title}>
        Read next
      </Heading>
      <ul>
        {pages.map(({ to, label }) => (
          <li key={to}>
            <Link to={to}>{words(label)}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
