import cl from 'clsx/lite';
import { type ComponentRef, forwardRef } from 'react';
import type { WithoutDataAttributes } from '../dataAttributes';
import type { SearchProps } from '../search';
import { Search } from '../search';

// Size is set on `Header`.
export type HeaderSearchProps = WithoutDataAttributes<SearchProps, 'data-size'>;

export const HeaderSearch = forwardRef<
  ComponentRef<typeof Search>,
  HeaderSearchProps
>(function HeaderSearch({ className, ...props }, ref) {
  return (
    <Search
      className={cl('uds-header__search', className)}
      ref={ref}
      {...props}
    />
  );
});
