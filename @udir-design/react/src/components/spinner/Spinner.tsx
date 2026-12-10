import {
  Spinner as DigdirSpinner,
  type SpinnerProps as DigdirSpinnerProps,
} from '@digdir/designsystemet-react';
import type { Color } from '@digdir/designsystemet-types';
import type {
  AriaAttributes,
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithDataColor } from '../dataAttributes';

// Digdir's props come from the `svg` element, which neither `DefaultProps` nor `src/html.ts`
// gives a `data-color`.
type SpinnerProps = WithDataColor<
  DigdirSpinnerProps & {
    // Declared here as well because Storybook's props table leaves out props whose first
    // declaration is in React's HTML attribute interfaces.
    /**
     * Indicates whether the element is exposed to an accessibility API.
     */
    'aria-hidden'?: AriaAttributes['aria-hidden'];
  },
  Color
>;

const Spinner = DigdirSpinner as ForwardRefExoticComponent<
  SpinnerProps & RefAttributes<ComponentRef<typeof DigdirSpinner>>
>;

export type { SpinnerProps };
export { Spinner };
