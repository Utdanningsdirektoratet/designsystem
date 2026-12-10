import cl from 'clsx/lite';
import { forwardRef } from 'react';
import type { WithoutDataAttributes } from '../../dataAttributes';
import type { LinkProps } from '../../link/Link';
import { Link } from '../../link/Link';

// Size is set on `Header`.
export type HeaderMenuLinkProps = WithoutDataAttributes<LinkProps, 'data-size'>;

export const HeaderMenuLink = forwardRef<
  HTMLAnchorElement,
  HeaderMenuLinkProps
>(function HeaderMenuLink({ className, children, ...props }, ref) {
  return (
    <li>
      <Link
        className={cl('uds-header__menu-link', className)}
        ref={ref}
        {...props}
      >
        {children}
      </Link>
    </li>
  );
});
