import {
  Divider as DigdirDivider,
  type DividerProps as DigdirDividerProps,
} from '@digdir/designsystemet-react';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithoutDataAttributes } from '../dataAttributes';

// The divider has a fixed neutral color, and `data-size` only changes its margin.
type DividerProps = WithoutDataAttributes<
  DigdirDividerProps,
  'data-color' | 'data-size'
>;

const Divider = DigdirDivider as ForwardRefExoticComponent<
  DividerProps & RefAttributes<ComponentRef<typeof DigdirDivider>>
>;

export type { DividerProps };
export { Divider };
