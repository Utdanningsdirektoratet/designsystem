/* Import Field's css here, otherwise it will not always be loaded in Storybook due to Textarea using Digdir's field directly */
import '../field/field.css';
import {
  Textarea as DigdirTextarea,
  type TextareaProps as DigdirTextareaProps,
} from '@digdir/designsystemet-react';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';

// Form fields only come in the neutral color.
type TextareaProps = Omit<DigdirTextareaProps, 'data-color'>;

const Textarea = DigdirTextarea as ForwardRefExoticComponent<
  TextareaProps & RefAttributes<ComponentRef<typeof DigdirTextarea>>
>;

export type { TextareaProps };
export { Textarea };
