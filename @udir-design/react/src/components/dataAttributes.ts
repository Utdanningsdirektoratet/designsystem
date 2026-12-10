import type { Size } from '@digdir/designsystemet-types';

/**
 * Props type `Props` with `data-color` limited to `DataColor`.
 *
 * Since v1.20, `@digdir/designsystemet-react` lets every component take any color through
 * `DefaultProps`. Combined with the `data-color` of `src/html.ts`, TypeScript turns that into
 * plain `string`, so components declare the colors they support with this instead.
 */
export type WithDataColor<Props, DataColor> =
  // Distributes over unions, so props types such as Textfield's keep their variants.
  Props extends unknown
    ? Omit<Props, 'data-color'> & {
        /**
         * Use `data-color` to change the color for descendant Designsystemet components and variables.
         */
        'data-color'?: DataColor;
      }
    : never;

/**
 * Props type `Props` without the data attributes `Keys`, for components where setting them makes
 * no sense, e.g. because the parent component sets them. The attributes still work in JSX, since
 * TypeScript doesn't check undeclared attribute names with a hyphen.
 */
export type WithoutDataAttributes<
  Props,
  Keys extends 'data-color' | 'data-size',
> = Props extends unknown ? Omit<Props, Keys> : never;

/**
 * `data-size` with a description, for props types that otherwise only get it from `src/html.ts`,
 * which has none.
 */
export type DataSizeProps = {
  // Same text as Digdir's `DefaultProps`: TypeScript joins the descriptions of all declarations
  // of a prop, and only drops identical ones.
  /**
   * Use `data-size` to change the size for descendant Designsystemet components and variables.
   *
   * Select from predefined sizes or define your own size.
   */
  'data-size'?: Size | (string & {});
};
