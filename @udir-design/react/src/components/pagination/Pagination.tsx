import {
  Pagination as DigdirPagination,
  PaginationButton as DigdirPaginationButton,
  type PaginationButtonProps as DigdirPaginationButtonProps,
  PaginationItem as DigdirPaginationItem,
  type PaginationItemProps as DigdirPaginationItemProps,
  PaginationList as DigdirPaginationList,
  type PaginationListProps as DigdirPaginationListProps,
  type PaginationProps as DigdirPaginationProps,
} from '@digdir/designsystemet-react';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithDataColor, WithoutDataAttributes } from '../dataAttributes';
import './pagination.css';

type PaginationProps = Omit<DigdirPaginationProps, 'data-color' | 'asChild'>;
type PaginationButtonProps = WithDataColor<
  DigdirPaginationButtonProps,
  'neutral' | 'danger'
>;
// Size is set on `Pagination`, and only the buttons take a color.
type PaginationListProps = WithoutDataAttributes<
  DigdirPaginationListProps,
  'data-color' | 'data-size'
>;
type PaginationItemProps = WithoutDataAttributes<
  DigdirPaginationItemProps,
  'data-color' | 'data-size'
>;

const PaginationButton = DigdirPaginationButton as ForwardRefExoticComponent<
  PaginationButtonProps &
    RefAttributes<ComponentRef<typeof DigdirPaginationButton>>
>;
const PaginationList = DigdirPaginationList as ForwardRefExoticComponent<
  PaginationListProps & RefAttributes<ComponentRef<typeof DigdirPaginationList>>
>;
const PaginationItem = DigdirPaginationItem as ForwardRefExoticComponent<
  PaginationItemProps & RefAttributes<ComponentRef<typeof DigdirPaginationItem>>
>;

const Pagination = DigdirPagination as ForwardRefExoticComponent<
  PaginationProps & RefAttributes<ComponentRef<typeof DigdirPagination>>
> & {
  Button: typeof PaginationButton;
  Item: typeof PaginationItem;
  List: typeof PaginationList;
};

// For some reason this fixes "ComponentSubcomponent" -> "Component.Subcomponent" in Storybook code snippets
Pagination.displayName = 'Pagination';

export type {
  PaginationButtonProps,
  PaginationItemProps,
  PaginationListProps,
  PaginationProps,
};
export { Pagination, PaginationButton, PaginationItem, PaginationList };
