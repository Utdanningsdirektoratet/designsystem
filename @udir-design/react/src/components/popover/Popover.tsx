import {
  Popover as DigdirPopover,
  type PopoverProps as DigdirPopoverProps,
  PopoverTrigger as DigdirPopoverTrigger,
  PopoverTriggerContext,
  type PopoverTriggerContextProps,
  type PopoverTriggerProps as DigdirPopoverTriggerProps,
} from '@digdir/designsystemet-react';
import type { Color, SeverityColors } from '@digdir/designsystemet-types';
import type {
  ButtonHTMLAttributes,
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithDataColor } from '../dataAttributes';

type PopoverProps = WithDataColor<DigdirPopoverProps, Color | SeverityColors>;
type PopoverTriggerProps = WithDataColor<
  DigdirPopoverTriggerProps,
  'neutral' | 'danger'
> &
  TriggerButtonProps;

// Digdir's button props, declared here as well because Storybook's props table leaves out props
// whose first declaration is in React's HTML attribute interfaces, and finds no description for
// the rest in Digdir's union.
type TriggerButtonProps = {
  /**
   * Specify the type of button. Unset when `asChild` is true
   * @default 'button'
   */
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
  /**
   * Native invoker commands. Specifies actions to perform on an element specified by commandfor. Polyfilled by designsystemet-web and includes a custom --show-non-modal command.
   * "show-modal", "close", "request-close", "show-popover", "hide-popover", "toggle-popover", "--show-non-modal"
   */
  command?: string;
  /**
   * Specifies the target element for "command".
   * value is ID of target
   */
  commandfor?: string;
};

const PopoverTrigger = DigdirPopoverTrigger as ForwardRefExoticComponent<
  PopoverTriggerProps & RefAttributes<ComponentRef<typeof DigdirPopoverTrigger>>
>;

const Popover = DigdirPopover as ForwardRefExoticComponent<
  PopoverProps & RefAttributes<ComponentRef<typeof DigdirPopover>>
> &
  Pick<typeof DigdirPopover, 'TriggerContext'> & {
    Trigger: typeof PopoverTrigger;
  };

// For some reason this fixes "ComponentSubcomponent" -> "Component.Subcomponent" in Storybook code snippets
Popover.displayName = 'Popover';

export type { PopoverProps, PopoverTriggerContextProps, PopoverTriggerProps };
export { Popover, PopoverTrigger, PopoverTriggerContext };
