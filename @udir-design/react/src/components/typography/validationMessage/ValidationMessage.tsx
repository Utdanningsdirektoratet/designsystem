import {
  ValidationMessage as DigdirValidationMessage,
  type ValidationMessageProps as DigdirValidationMessageProps,
} from '@digdir/designsystemet-react';
import type { SeverityColors } from '@digdir/designsystemet-types';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithDataColor } from '../../dataAttributes';

type ValidationMessageProps = WithDataColor<
  DigdirValidationMessageProps,
  SeverityColors
>;

const ValidationMessage = DigdirValidationMessage as ForwardRefExoticComponent<
  ValidationMessageProps &
    RefAttributes<ComponentRef<typeof DigdirValidationMessage>>
>;

export type { ValidationMessageProps };
export { ValidationMessage };
