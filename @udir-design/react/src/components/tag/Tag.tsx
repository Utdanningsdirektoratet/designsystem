import {
  Tag as DigdirTag,
  type TagProps as DigdirTagProps,
} from '@digdir/designsystemet-react';
import type { Color, SeverityColors } from '@digdir/designsystemet-types';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithDataColor } from '../dataAttributes';
import './tag.css';

type TagProps = WithDataColor<DigdirTagProps, Color | SeverityColors>;

const Tag = DigdirTag as ForwardRefExoticComponent<
  TagProps & RefAttributes<ComponentRef<typeof DigdirTag>>
>;

export type { TagProps };
export { Tag };
