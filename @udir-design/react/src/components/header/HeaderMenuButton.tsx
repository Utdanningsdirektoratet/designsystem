import cl from 'clsx/lite';
import { forwardRef } from 'react';
import type { ButtonProps } from '../button';
import { Button } from '../button';
import type { WithoutDataAttributes } from '../dataAttributes';

// Size is set on `Header`.
export type HeaderMenuButtonProps = WithoutDataAttributes<
  ButtonProps,
  'data-size'
>;

export const HeaderMenuButton = forwardRef<
  HTMLButtonElement,
  HeaderMenuButtonProps
>(function HeaderMenuButton({ className, children, ...props }, ref) {
  return (
    <Button
      className={cl('uds-header__menu-button', className)}
      variant="tertiary"
      popovertarget="uds-header-menu"
      ref={ref}
      {...props}
    >
      {children ? children : 'Meny'}
    </Button>
  );
});
