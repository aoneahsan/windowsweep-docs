import { useRef, type ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import { ECOSYSTEM_PRODUCTS, MAIN_PRODUCTS } from '@site/src/data/ecosystem';
import ProductLinks from './ProductLinks';
import { useSlides } from './useSlides';
import styles from './styles.module.css';

const ROW_ID = 'zaions-products';

/** One of the band's three round-cornered controls. */
function Control({
  label,
  path,
  onClick,
}: {
  readonly label: string;
  readonly path: string;
  readonly onClick: () => void;
}): ReactNode {
  return (
    <button type="button" aria-label={label} aria-controls={ROW_ID} onClick={onClick}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
        <path
          d={path}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

/**
 * "More from Zaions", above the footer of every page but `/ecosystem/`, which lists them all. The main
 * products run in their maker's order, numbered the way windowsweep numbers its own sections. Every one
 * is in the served HTML; the script only moves the row.
 */
export default function MoreFromZaions(): ReactNode {
  const rowRef = useRef<HTMLOListElement>(null);
  const slides = useSlides(rowRef);
  return (
    <section
      data-later
      {...slides.holdProps}
      className={styles.band}
      data-showcase="more-from-zaions"
      aria-labelledby="more-from-zaions"
    >
      <div className="container">
        <div className={styles.head}>
          <div>
            <Heading as="h2" id="more-from-zaions" className={styles.title}>
              More from Zaions
            </Heading>
            <p className={styles.lead}>
              windowsweep comes from Zaions, and so do these. Two of them clean a Mac and a Linux
              machine; the rest have nothing to do with disk space.
            </p>
          </div>
          <div className={styles.controls}>
            <Control
              label="Previous products"
              path="M15 5l-7 7 7 7"
              onClick={() => slides.move(-1)}
            />
            {slides.canPlay ? (
              <Control
                label={slides.paused ? 'Let the list move' : 'Stop the list moving'}
                path={slides.paused ? 'M8 5.5v13l10.5-6.5z' : 'M9 6v12M15 6v12'}
                onClick={slides.toggle}
              />
            ) : null}
            <Control label="Next products" path="M9 5l7 7-7 7" onClick={() => slides.move(1)} />
          </div>
        </div>
        <ol className={styles.row} id={ROW_ID} ref={rowRef}>
          {MAIN_PRODUCTS.map((product, index) => (
            <li key={product.id} className={styles.item}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <img src={product.logo} alt="" width={32} height={32} loading="lazy" />
              <p className={styles.name}>{product.name}</p>
              <p className={styles.line}>{product.line}</p>
              <p className={styles.visit}>
                <ProductLinks product={product} />
              </p>
            </li>
          ))}
        </ol>
        <Link className={styles.all} to="/ecosystem">
          See all {ECOSYSTEM_PRODUCTS.length} products from Zaions
        </Link>
      </div>
    </section>
  );
}
