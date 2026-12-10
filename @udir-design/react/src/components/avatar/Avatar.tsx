import './avatar.css';
import {
  Avatar as DigdirAvatar,
  type AvatarProps as DigdirAvatarProps,
} from '@digdir/designsystemet-react';
import type { Color } from '@digdir/designsystemet-types';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithDataColor } from '../dataAttributes';

type AvatarProps = WithDataColor<Omit<DigdirAvatarProps, 'variant'>, Color>;
const Avatar = DigdirAvatar as ForwardRefExoticComponent<
  AvatarProps & RefAttributes<ComponentRef<typeof DigdirAvatar>>
>;

export type { AvatarProps };
export { Avatar };
