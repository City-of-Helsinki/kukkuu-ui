import React from 'react';
import {
  useHref,
  useInRouterContext,
  useLinkClickHandler,
} from 'react-router';

import { toInternalRoute } from '../../route/utils/isInternalHref';
import Link from './Link';

type AnchorChildProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  openInNewTab?: boolean;
};

type RoutedAnchorChildProps = {
  to: string;
  child: React.ReactElement<AnchorChildProps>;
};

const RoutedAnchorChild: React.FC<RoutedAnchorChildProps> = ({ to, child }) => {
  const resolvedHref = useHref(to);
  const handleInternalClick = useLinkClickHandler(to);
  const childOnClick = child.props.onClick;

  // RHHC's Link contract: this wrapper must not render its own <a>,
  // it enhances the <a> rendered by RHHC's LinkBase.
  // eslint-disable-next-line @eslint-react/no-clone-element
  return React.cloneElement(child, {
    href: resolvedHref,
    onClick: (event: React.MouseEvent<HTMLAnchorElement>) => {
      childOnClick?.(event);
      if (!event.defaultPrevented) {
        handleInternalClick(event);
      }
    },
  });
};

/**
 * Router adapter for `react-helsinki-headless-cms` `config.components.Link`.
 *
 * RHHC's `Link` wraps its own `<LinkBase>` (which already renders an `<a>`)
 * inside `config.components.Link`. Cloning the child anchor and attaching
 * React Router's `useLinkClickHandler` enables SPA navigation without
 * rendering nested `<a>` elements.
 */
export const RHHCRoutedLink: React.FC<
  React.AnchorHTMLAttributes<HTMLAnchorElement>
> = ({ href, children, ...props }) => {
  const inRouter = useInRouterContext();
  const internalRoute = toInternalRoute(href ?? '');

  if (React.isValidElement<AnchorChildProps>(children)) {
    const opensInNewTab =
      children.props.target === '_blank' ||
      props.target === '_blank' ||
      Boolean(children.props.openInNewTab);

    if (!inRouter || internalRoute === null || opensInNewTab) {
      return children;
    }

    return <RoutedAnchorChild to={internalRoute} child={children} />;
  }

  return (
    <Link href={href} to={href ?? ''} {...props}>
      {children}
    </Link>
  );
};

export default RHHCRoutedLink;
