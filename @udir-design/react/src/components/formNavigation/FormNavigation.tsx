import cl from 'clsx/lite';
import type { HTMLAttributes } from 'react';
import { forwardRef } from 'react';
import type { DataSizeProps, WithoutDataAttributes } from '../dataAttributes';
import './formNavigation.css';

// FormNavigation has fixed colors.
export type FormNavigationProps = WithoutDataAttributes<
  HTMLAttributes<HTMLDivElement>,
  'data-color'
> &
  DataSizeProps;
export type FormNavigationState = 'idle' | 'active' | 'completed' | 'invalid';

export const FormNavigation = forwardRef<HTMLDivElement, FormNavigationProps>(
  function FormNavigation({ className, ...rest }, ref) {
    return (
      <div
        className={cl('uds-form-navigation', className)}
        ref={ref}
        {...rest}
      />
    );
  },
);
