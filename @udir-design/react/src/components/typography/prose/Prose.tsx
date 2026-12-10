import type { Color } from '@digdir/designsystemet-types';
import cl from 'clsx/lite';
import type {
  ForwardRefExoticComponent,
  HTMLAttributes,
  RefAttributes,
} from 'react';
import { forwardRef } from 'react';
import type {
  DataSizeProps,
  WithDataColor,
  WithoutDataAttributes,
} from '../../dataAttributes';
import './prose.css';

export type ProseProps = WithDataColor<
  WithoutDataAttributes<HTMLAttributes<HTMLDivElement>, 'data-size'>,
  Color
> &
  DataSizeProps;

// Annotated so the declaration file refers to `ProseProps`. Inferred, TypeScript writes out
// `Color` as it resolves with this repo's theme types, which leaves no colors for apps without them.
/**
 * Use `Prose` to render elements
 * with a preset spacing grid.
 *
 * @example
 * <Prose>
 *  <Heading>Title</Heading>
 *  <Paragraph>Ingress</Paragraph>
 * </Prose>
 */
export const Prose: ForwardRefExoticComponent<
  ProseProps & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, ProseProps>(function Prose(
  { children, className, ...rest },
  ref,
) {
  return (
    <div className={cl(`uds-prose`, className)} ref={ref} {...rest}>
      {children}
    </div>
  );
});
