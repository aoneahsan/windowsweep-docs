import type { ReactNode } from 'react';
import type { EcosystemProduct } from '@site/src/data/ecosystem';

/** A followed link to one of our own sites, in a new tab a screen reader is told about. */
function OwnLink({ href, children }: { readonly href: string; readonly children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

/** The way to a product, and to its documentation when it has one and `docs` asks for it. */
export default function ProductLinks({
  product,
  docs = false,
}: {
  readonly product: EcosystemProduct;
  readonly docs?: boolean;
}): ReactNode {
  return (
    <>
      <OwnLink href={product.url}>Visit {product.visitName}</OwnLink>
      {docs && product.docsUrl !== null ? (
        <OwnLink href={product.docsUrl}>{product.name} docs</OwnLink>
      ) : null}
    </>
  );
}
