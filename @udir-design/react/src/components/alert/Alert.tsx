import {
  Alert as DigdirAlert,
  type AlertProps as DigdirAlertProps,
} from '@digdir/designsystemet-react';
import type { SeverityColors } from '@digdir/designsystemet-types';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import './alert.css';

type AlertProps = Omit<DigdirAlertProps, 'data-color'> & {
  /**
   * The severity of the alert, which sets its color.
   */
  'data-color'?: SeverityColors;
};

const Alert = DigdirAlert as ForwardRefExoticComponent<
  AlertProps & RefAttributes<ComponentRef<typeof DigdirAlert>>
>;

export type { AlertProps };
export { Alert };
