import {
  Details as DigdirDetails,
  DetailsContent as DigdirDetailsContent,
  type DetailsContentProps as DigdirDetailsContentProps,
  type DetailsProps as DigdirDetailsProps,
  DetailsSummary as DigdirDetailsSummary,
  type DetailsSummaryProps as DigdirDetailsSummaryProps,
} from '@digdir/designsystemet-react';
import type { Color } from '@digdir/designsystemet-types';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithDataColor, WithoutDataAttributes } from '../dataAttributes';

type DetailsProps = WithDataColor<DigdirDetailsProps, Color>;
// Color and size are set on `Details`.
type DetailsSummaryProps = WithoutDataAttributes<
  DigdirDetailsSummaryProps,
  'data-color' | 'data-size'
>;
type DetailsContentProps = WithoutDataAttributes<
  DigdirDetailsContentProps,
  'data-color' | 'data-size'
>;

const DetailsSummary = DigdirDetailsSummary as ForwardRefExoticComponent<
  DetailsSummaryProps & RefAttributes<ComponentRef<typeof DigdirDetailsSummary>>
>;
const DetailsContent = DigdirDetailsContent as ForwardRefExoticComponent<
  DetailsContentProps & RefAttributes<ComponentRef<typeof DigdirDetailsContent>>
>;

const Details = DigdirDetails as ForwardRefExoticComponent<
  DetailsProps & RefAttributes<ComponentRef<typeof DigdirDetails>>
> & {
  Summary: typeof DetailsSummary;
  Content: typeof DetailsContent;
};

// For some reason this fixes "ComponentSubcomponent" -> "Component.Subcomponent" in Storybook code snippets
Details.displayName = 'Details';

export type { DetailsContentProps, DetailsProps, DetailsSummaryProps };
export { Details, DetailsContent, DetailsSummary };
