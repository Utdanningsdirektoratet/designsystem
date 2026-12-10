import cl from 'clsx/lite';
import type { HTMLAttributes } from 'react';
import { forwardRef } from 'react';
import type { WithoutDataAttributes } from '../../dataAttributes';

// Size is set on `Header`.
export type HeaderNavigationProps = WithoutDataAttributes<
  HTMLAttributes<HTMLElement>,
  'data-color' | 'data-size'
>;

export const HeaderNavigation = forwardRef<HTMLElement, HeaderNavigationProps>(
  function HeaderNavigation({ children, className, ...rest }, ref) {
    return (
      <nav
        aria-label="header-navigation"
        className={cl('uds-header__navigation', className)}
        ref={ref}
        {...rest}
      >
        <ul>{children}</ul>
      </nav>
    );
  },
);
