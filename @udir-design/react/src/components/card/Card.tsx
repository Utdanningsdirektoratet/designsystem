import './card.css';
import {
  Card as DigdirCard,
  CardBlock as DigdirCardBlock,
  type CardBlockProps as DigdirCardBlockProps,
  type CardProps as DigdirCardProps,
} from '@digdir/designsystemet-react';
import type { Color } from '@digdir/designsystemet-types';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithDataColor, WithoutDataAttributes } from '../dataAttributes';

type CardProps = WithDataColor<DigdirCardProps, Color>;
// Color and size are set on the `Card`.
type CardBlockProps = WithoutDataAttributes<
  DigdirCardBlockProps,
  'data-color' | 'data-size'
>;

const CardBlock = DigdirCardBlock as ForwardRefExoticComponent<
  CardBlockProps & RefAttributes<ComponentRef<typeof DigdirCardBlock>>
>;

const Card = DigdirCard as ForwardRefExoticComponent<
  CardProps & RefAttributes<ComponentRef<typeof DigdirCard>>
> & {
  Block: typeof CardBlock;
};

// For some reason this fixes "ComponentSubcomponent" -> "Component.Subcomponent" in Storybook code snippets
Card.displayName = 'Card';

export type { CardBlockProps, CardProps };
export { Card, CardBlock };
