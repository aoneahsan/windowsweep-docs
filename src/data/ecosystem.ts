import roster from './ecosystem.json';

/**
 * Every other Zaions product, as these docs show it. Names, addresses and marks are vendored into
 * `ecosystem.json`; each `line` is written for these docs and used on no other site.
 */
export interface EcosystemProduct {
  readonly id: string;
  readonly name: string;
  /** The name after "Visit": a person's site is visited by its address. */
  readonly visitName: string;
  readonly kind: string;
  readonly url: string;
  readonly docsUrl: string | null;
  readonly logo: string;
  /** Its place in the maker's list of main products; `null` for those only `/ecosystem/` shows. */
  readonly mainOrder: number | null;
  readonly line: string;
}

/** A product never lists itself: it is absent from the JSON and dropped again here. */
const CURRENT_PRODUCT = 'windowsweep';

/** Every product `/ecosystem/` lists: the main ones first, then the rest by id. */
export const ECOSYSTEM_PRODUCTS: readonly EcosystemProduct[] = roster.products.filter(
  (product) => product.id !== CURRENT_PRODUCT
);

/** The band above the footer: the main products, lowest `mainOrder` first, as the JSON has them. */
export const MAIN_PRODUCTS: readonly EcosystemProduct[] = ECOSYSTEM_PRODUCTS.filter(
  (product) => product.mainOrder !== null
);
