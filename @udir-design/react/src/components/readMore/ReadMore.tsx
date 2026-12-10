import cl from 'clsx/lite';
import '@u-elements/u-details/polyfill';
import type { HTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';
import type { DataSizeProps, WithoutDataAttributes } from '../dataAttributes';
import './readMore.css';

// ReadMore has fixed colors.
export type ReadMoreProps = WithoutDataAttributes<
  HTMLAttributes<HTMLDetailsElement>,
  'data-color'
> &
  DataSizeProps & {
    /**
     * Text to be displayed in the ReadMore summary
     */
    summary: string;
    /**
     * Controls open-state.
     *
     * @default undefined
     */
    open?: boolean;
    /**
     * Content for the collapsible section
     */
    children?: ReactNode;
  };

/**
 * ReadMore component
 *
 * @example
 * <ReadMore summary="summary">
 *  Content
 * </ReadMore>
 */
export const ReadMore = forwardRef<HTMLDetailsElement, ReadMoreProps>(
  function ReadMore({ className, summary, children, ...rest }, ref) {
    return (
      <details className={cl('uds-readmore', className)} ref={ref} {...rest}>
        <summary>{summary}</summary>
        <div>{children}</div>
      </details>
    );
  },
);
