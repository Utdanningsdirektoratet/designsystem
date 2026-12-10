import './errorSummary.css';
import {
  ErrorSummary as DigdirErrorSummary,
  ErrorSummaryHeading as DigdirErrorSummaryHeading,
  ErrorSummaryItem as DigdirErrorSummaryItem,
  ErrorSummaryLink as DigdirErrorSummaryLink,
  ErrorSummaryList as DigdirErrorSummaryList,
  type ErrorSummaryHeadingProps as DigdirErrorSummaryHeadingProps,
  type ErrorSummaryItemProps as DigdirErrorSummaryItemProps,
  type ErrorSummaryLinkProps as DigdirErrorSummaryLinkProps,
  type ErrorSummaryListProps as DigdirErrorSummaryListProps,
  type ErrorSummaryProps as DigdirErrorSummaryProps,
} from '@digdir/designsystemet-react';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithoutDataAttributes } from '../dataAttributes';

// The error summary has fixed colors, so none of its parts take a color. Its size is set on
// `ErrorSummary`; only the heading keeps its own text size.
type ErrorSummaryProps = Omit<
  DigdirErrorSummaryProps,
  'asChild' | 'data-color'
>;
type ErrorSummaryHeadingProps = WithoutDataAttributes<
  DigdirErrorSummaryHeadingProps,
  'data-color'
>;
type ErrorSummaryItemProps = WithoutDataAttributes<
  DigdirErrorSummaryItemProps,
  'data-color' | 'data-size'
>;
type ErrorSummaryLinkProps = WithoutDataAttributes<
  DigdirErrorSummaryLinkProps,
  'data-color' | 'data-size'
>;
type ErrorSummaryListProps = WithoutDataAttributes<
  DigdirErrorSummaryListProps,
  'data-color' | 'data-size'
>;

// The subcomponents are typed with their named props types, which carry the JSDoc that
// @digdir/designsystemet-react's own declarations leave out.
const ErrorSummaryHeading =
  DigdirErrorSummaryHeading as ForwardRefExoticComponent<
    ErrorSummaryHeadingProps &
      RefAttributes<ComponentRef<typeof DigdirErrorSummaryHeading>>
  >;
const ErrorSummaryItem = DigdirErrorSummaryItem as ForwardRefExoticComponent<
  ErrorSummaryItemProps &
    RefAttributes<ComponentRef<typeof DigdirErrorSummaryItem>>
>;
const ErrorSummaryLink = DigdirErrorSummaryLink as ForwardRefExoticComponent<
  ErrorSummaryLinkProps &
    RefAttributes<ComponentRef<typeof DigdirErrorSummaryLink>>
>;
const ErrorSummaryList = DigdirErrorSummaryList as ForwardRefExoticComponent<
  ErrorSummaryListProps &
    RefAttributes<ComponentRef<typeof DigdirErrorSummaryList>>
>;

const ErrorSummary = DigdirErrorSummary as ForwardRefExoticComponent<
  ErrorSummaryProps & RefAttributes<ComponentRef<typeof DigdirErrorSummary>>
> & {
  Heading: typeof ErrorSummaryHeading;
  Item: typeof ErrorSummaryItem;
  Link: typeof ErrorSummaryLink;
  List: typeof ErrorSummaryList;
};

// For some reason this fixes "ComponentSubcomponent" -> "Component.Subcomponent" in Storybook code snippets
ErrorSummary.displayName = 'ErrorSummary';

export type {
  ErrorSummaryHeadingProps,
  ErrorSummaryItemProps,
  ErrorSummaryLinkProps,
  ErrorSummaryListProps,
  ErrorSummaryProps,
};
export {
  ErrorSummary,
  ErrorSummaryHeading,
  ErrorSummaryItem,
  ErrorSummaryLink,
  ErrorSummaryList,
};
