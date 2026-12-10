import { type HTMLAttributes, type ReactNode } from 'react';
import { forwardRef } from 'react';
import type { WithoutDataAttributes } from '../dataAttributes';
import './formSummary.css';

// Color and size are set on `FormSummary`.
export type FormSummaryFieldsProps = WithoutDataAttributes<
  HTMLAttributes<HTMLDListElement>,
  'data-color' | 'data-size'
> & {
  /**
   * One or more `FormSummary.Field` components.
   */
  children: ReactNode;
};

export const FormSummaryFields = forwardRef<
  HTMLDListElement,
  FormSummaryFieldsProps
>(function FormSummaryFields({ ...rest }, ref) {
  return <dl ref={ref} {...rest} />;
});
