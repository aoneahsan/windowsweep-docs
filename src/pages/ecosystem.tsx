import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import { useHistory, useLocation } from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import ProductLinks from '@site/src/components/MoreFromZaions/ProductLinks';
import { ECOSYSTEM_PRODUCTS, type EcosystemProduct } from '@site/src/data/ecosystem';
import styles from './ecosystem.module.css';

const SITE = 'https://windowsweep-docs.aoneahsan.com';
const VIEWS = [
  ['grid', 'Grid'],
  ['list', 'List'],
  ['table', 'Table'],
] as const;
type View = (typeof VIEWS)[number][0];

/** Each entry as schema.org sees it. The maker's own site is a website about a person, not an app. */
const schemaItem = (product: EcosystemProduct): object =>
  product.kind === 'Developer'
    ? {
        '@type': 'WebSite',
        name: product.visitName,
        url: product.url,
        about: { '@id': 'https://aoneahsan.com/#person' },
      }
    : {
        '@type': 'SoftwareApplication',
        name: product.name,
        url: product.url,
        description: product.line,
        creator: { '@id': 'https://aoneahsan.com/#person' },
      };

const COLLECTION = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${SITE}/ecosystem/#page`,
  name: 'More from Zaions',
  url: `${SITE}/ecosystem/`,
  publisher: { '@id': 'https://zaions.com/#organization' },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: ECOSYSTEM_PRODUCTS.length,
    itemListElement: ECOSYSTEM_PRODUCTS.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: schemaItem(product),
    })),
  },
};

function ProductTable(): ReactNode {
  return (
    <div className={styles.scroll} tabIndex={0} role="region" aria-label="Products from Zaions">
      <table>
        <thead>
          <tr>
            <th scope="col">Product</th>
            <th scope="col">What it is</th>
            <th scope="col">What you do with it</th>
            <th scope="col">Links</th>
          </tr>
        </thead>
        <tbody>
          {ECOSYSTEM_PRODUCTS.map((product) => (
            <tr key={product.id}>
              <th scope="row">{product.name}</th>
              <td>{product.kind}</td>
              <td>{product.line}</td>
              <td className={styles.links}>
                <ProductLinks product={product} docs />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** `/ecosystem/`: every other Zaions product, as a grid, a list or a table named in the address. */
export default function Ecosystem(): ReactNode {
  const history = useHistory();
  const { pathname, search } = useLocation();
  const isBrowser = useIsBrowser();
  const asked = isBrowser ? new URLSearchParams(search).get('view') : null;
  const view: View = VIEWS.find(([id]) => id === asked)?.[0] ?? 'grid';
  return (
    <Layout
      title="More from Zaions"
      description="The other products from the people behind windowsweep: the Mac and Linux cleaners, web apps, Android apps and developer packages, with their documentation."
    >
      <Head>
        <script type="application/ld+json">{JSON.stringify(COLLECTION)}</script>
      </Head>
      <main className="container margin-vert--xl">
        <Heading as="h1">More from Zaions</Heading>
        <p className={styles.lead}>
          windowsweep cleans Windows. If you came here for a Mac or a Linux machine, macleanup and
          linux-cleanup are the same idea on those systems. The other{' '}
          {ECOSYSTEM_PRODUCTS.length - 2} products do unrelated jobs, and most have documentation of
          their own.
        </p>
        <p>
          Looking for windowsweep itself? It is on the <Link to="/apps">Get windowsweep</Link> page,
          and <Link to="/about">The windowsweep team</Link> says who looks after it.
        </p>
        <div className={styles.views} role="group" aria-label="Show the products as">
          {VIEWS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() =>
                history.replace({ pathname, search: id === 'grid' ? '' : `?view=${id}` })
              }
            >
              {label}
            </button>
          ))}
        </div>
        {view === 'table' ? (
          <ProductTable />
        ) : (
          <ul className={view === 'grid' ? styles.grid : styles.list}>
            {ECOSYSTEM_PRODUCTS.map((product) => (
              <li key={product.id}>
                <img src={product.logo} alt="" width={40} height={40} loading="lazy" />
                <div>
                  <Heading as="h2" className={styles.name}>
                    {product.name}
                  </Heading>
                  <p className={styles.kind}>{product.kind}</p>
                  <p>{product.line}</p>
                  <p className={styles.links}>
                    <ProductLinks product={product} docs />
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </Layout>
  );
}
