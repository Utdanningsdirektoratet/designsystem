import {
  Tooltip as DigdirTooltip,
  type TooltipProps as DigdirTooltipProps,
} from '@digdir/designsystemet-react';
import type { Color } from '@digdir/designsystemet-types';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithDataColor } from '../dataAttributes';

type TooltipProps = WithDataColor<
  Omit<DigdirTooltipProps, 'open' | 'type'>,
  Color
>;

const Tooltip = DigdirTooltip as ForwardRefExoticComponent<
  TooltipProps & RefAttributes<ComponentRef<typeof DigdirTooltip>>
>;

export type { TooltipProps };
export { Tooltip };
