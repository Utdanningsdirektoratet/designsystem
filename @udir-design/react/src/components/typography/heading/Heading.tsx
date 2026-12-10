import {
  Heading as DigdirHeading,
  type HeadingProps as DigdirHeadingProps,
} from '@digdir/designsystemet-react';
import { forwardRef } from 'react';
import type { WithoutDataAttributes } from '../../dataAttributes';
import './heading.css';

// `data-color` has no visible effect on a heading's text.
export type HeadingProps = WithoutDataAttributes<
  DigdirHeadingProps,
  'data-color'
>;

export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  function Heading({ children, id, ...rest }, ref) {
    return (
      <DigdirHeading
        {...rest}
        id={id}
        ref={ref}
        {...(id ? { tabIndex: -1 } : {})}
      >
        {children}
      </DigdirHeading>
    );
  },
);
