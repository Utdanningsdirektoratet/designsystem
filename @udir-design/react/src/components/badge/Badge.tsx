import {
  Badge as DigdirBadge,
  BadgePosition as DigdirBadgePosition,
  type BadgePositionProps as DigdirBadgePositionProps,
  type BadgeProps as DigdirBadgeProps,
} from '@digdir/designsystemet-react';
import type { Color } from '@digdir/designsystemet-types';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithDataColor } from '../dataAttributes';

type BadgeProps = Omit<DigdirBadgeProps, 'data-color'> & {
  /**
   * Change the color scheme of badge
   */
  'data-color'?: 'neutral' | 'success' | 'danger' | 'info' | 'warning';
};
type BadgePositionProps = WithDataColor<DigdirBadgePositionProps, Color>;

const BadgePosition = DigdirBadgePosition as ForwardRefExoticComponent<
  BadgePositionProps & RefAttributes<ComponentRef<typeof DigdirBadgePosition>>
>;

const Badge = DigdirBadge as ForwardRefExoticComponent<
  BadgeProps & RefAttributes<ComponentRef<typeof DigdirBadge>>
> & { Position: typeof BadgePosition };

export type { BadgePositionProps, BadgeProps };
export { Badge, BadgePosition };
