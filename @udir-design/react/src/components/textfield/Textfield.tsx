/* Import Field's css here, otherwise it will not always be loaded in Storybook due to Textfield using Digdir's field directly */
import '../field/field.css';
import {
  Textfield as DigdirTextfield,
  type TextfieldProps as DigdirTextfieldProps,
} from '@digdir/designsystemet-react';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';

// Form fields only come in the neutral color. Distributes over Digdir's union, so the
// input and textarea variants are kept.
type TextfieldProps = DigdirTextfieldProps extends infer Props
  ? Props extends unknown
    ? Omit<Props, 'data-color'> & InputProps
    : never
  : never;

// Digdir's input props, declared here as well because Storybook's props table leaves out props
// whose first declaration is in React's HTML attribute interfaces. Not `role`: Digdir's
// description only gives `switch` on `checkbox`/`radio`, which Textfield doesn't take as `type`,
// so it would point users to something Textfield can't do. `role` is still accepted.
type InputProps = {
  /**
   * Disables element
   * @note Avoid using if possible for accessibility purposes
   */
  disabled?: boolean;
  /**
   * Toggle `readOnly`
   */
  readOnly?: boolean;
};

const Textfield = DigdirTextfield as ForwardRefExoticComponent<
  TextfieldProps & RefAttributes<ComponentRef<typeof DigdirTextfield>>
>;

export type { TextfieldProps };
export { Textfield };
