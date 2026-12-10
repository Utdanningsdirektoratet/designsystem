import {
  Breadcrumbs as DigdirBreadcrumbs,
  BreadcrumbsItem as DigdirBreadcrumbsItem,
  type BreadcrumbsItemProps as DigdirBreadcrumbsItemProps,
  BreadcrumbsLink as DigdirBreadcrumbsLink,
  type BreadcrumbsLinkProps as DigdirBreadcrumbsLinkProps,
  BreadcrumbsList as DigdirBreadcrumbsList,
  type BreadcrumbsListProps as DigdirBreadcrumbsListProps,
  type BreadcrumbsProps as DigdirBreadcrumbsProps,
} from '@digdir/designsystemet-react';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithoutDataAttributes } from '../dataAttributes';
import './breadcrumbs.css';

// Breadcrumbs only come in the neutral color, like `Link`. Size is set on `Breadcrumbs`.
type BreadcrumbsProps = Omit<DigdirBreadcrumbsProps, 'data-color'>;
type BreadcrumbsLinkProps = WithoutDataAttributes<
  DigdirBreadcrumbsLinkProps,
  'data-color' | 'data-size'
>;
type BreadcrumbsListProps = WithoutDataAttributes<
  DigdirBreadcrumbsListProps,
  'data-color' | 'data-size'
>;
type BreadcrumbsItemProps = WithoutDataAttributes<
  DigdirBreadcrumbsItemProps,
  'data-color' | 'data-size'
>;

// Typed with its named props type, which carries the JSDoc that
// @digdir/designsystemet-react's own declaration leaves out.
const BreadcrumbsLink = DigdirBreadcrumbsLink as ForwardRefExoticComponent<
  BreadcrumbsLinkProps &
    RefAttributes<ComponentRef<typeof DigdirBreadcrumbsLink>>
>;
const BreadcrumbsList = DigdirBreadcrumbsList as ForwardRefExoticComponent<
  BreadcrumbsListProps &
    RefAttributes<ComponentRef<typeof DigdirBreadcrumbsList>>
>;
const BreadcrumbsItem = DigdirBreadcrumbsItem as ForwardRefExoticComponent<
  BreadcrumbsItemProps &
    RefAttributes<ComponentRef<typeof DigdirBreadcrumbsItem>>
>;

const Breadcrumbs = DigdirBreadcrumbs as ForwardRefExoticComponent<
  BreadcrumbsProps & RefAttributes<ComponentRef<typeof DigdirBreadcrumbs>>
> & {
  Item: typeof BreadcrumbsItem;
  Link: typeof BreadcrumbsLink;
  List: typeof BreadcrumbsList;
};

// For some reason this fixes "ComponentSubcomponent" -> "Component.Subcomponent" in Storybook code snippets
Breadcrumbs.displayName = 'Breadcrumbs';

export type {
  BreadcrumbsItemProps,
  BreadcrumbsLinkProps,
  BreadcrumbsListProps,
  BreadcrumbsProps,
};
export { Breadcrumbs, BreadcrumbsItem, BreadcrumbsLink, BreadcrumbsList };
