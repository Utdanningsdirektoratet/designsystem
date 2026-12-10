import cl from 'clsx/lite';
import type { HTMLAttributes } from 'react';
import { forwardRef } from 'react';
import type { DataSizeProps, WithoutDataAttributes } from '../dataAttributes';

export type FooterListProps = {
  variant?: 'simple' | 'social';
} & WithoutDataAttributes<HTMLAttributes<HTMLUListElement>, 'data-color'> &
  DataSizeProps;

export const FooterList = forwardRef<HTMLUListElement, FooterListProps>(
  function FooterList({ variant = 'simple', className, ...rest }, ref) {
    return (
      <ul
        className={cl(`uds-footer__list`, className)}
        data-variant={variant}
        ref={ref}
        {...rest}
      />
    );
  },
);
