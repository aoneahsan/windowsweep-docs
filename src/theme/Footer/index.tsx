import type { ComponentProps, ReactNode } from 'react';
import { useLocation } from '@docusaurus/router';
import Footer from '@theme-original/Footer';
import MoreFromZaions from '@site/src/components/MoreFromZaions';

/** The theme's footer, with "More from Zaions" above it on every page but the one that lists them all. */
export default function FooterWithEcosystem(props: ComponentProps<typeof Footer>): ReactNode {
  const { pathname } = useLocation();
  return (
    <>
      {/^\/ecosystem\/?$/.test(pathname) ? null : <MoreFromZaions />}
      <Footer {...props} />
    </>
  );
}
