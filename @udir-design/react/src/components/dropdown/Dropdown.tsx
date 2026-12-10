import {
  Dropdown as DigdirDropdown,
  DropdownButton as DigdirDropdownButton,
  type DropdownButtonProps as DigdirDropdownButtonProps,
  DropdownHeading as DigdirDropdownHeading,
  type DropdownHeadingProps as DigdirDropdownHeadingProps,
  DropdownItem,
  type DropdownItemProps,
  DropdownList,
  type DropdownListProps,
  type DropdownProps as DigdirDropdownProps,
  DropdownTrigger as DigdirDropdownTrigger,
  DropdownTriggerContext,
  type DropdownTriggerContextProps,
  type PopoverTriggerProps,
} from '@digdir/designsystemet-react';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithDataColor, WithoutDataAttributes } from '../dataAttributes';
import './dropdown.css';

type DropdownProps = Omit<DigdirDropdownProps, 'data-color'>;
type DropdownButtonProps = WithDataColor<
  DigdirDropdownButtonProps,
  'neutral' | 'danger'
>;
type DropdownTriggerProps = WithDataColor<
  PopoverTriggerProps,
  'neutral' | 'danger'
>;
// The heading takes its color from the dropdown.
type DropdownHeadingProps = WithoutDataAttributes<
  DigdirDropdownHeadingProps,
  'data-color'
>;

// Typed with its named props type, which carries the JSDoc that
// @digdir/designsystemet-react's own declaration leaves out.
const DropdownHeading = DigdirDropdownHeading as ForwardRefExoticComponent<
  DropdownHeadingProps &
    RefAttributes<ComponentRef<typeof DigdirDropdownHeading>>
>;
const DropdownButton = DigdirDropdownButton as ForwardRefExoticComponent<
  DropdownButtonProps & RefAttributes<ComponentRef<typeof DigdirDropdownButton>>
>;
const DropdownTrigger = DigdirDropdownTrigger as ForwardRefExoticComponent<
  DropdownTriggerProps &
    RefAttributes<ComponentRef<typeof DigdirDropdownTrigger>>
>;

const Dropdown = DigdirDropdown as ForwardRefExoticComponent<
  DropdownProps & RefAttributes<ComponentRef<typeof DigdirDropdown>>
> &
  Pick<typeof DigdirDropdown, 'TriggerContext' | 'List' | 'Item'> & {
    Button: typeof DropdownButton;
    Heading: typeof DropdownHeading;
    Trigger: typeof DropdownTrigger;
  };

// For some reason this fixes "ComponentSubcomponent" -> "Component.Subcomponent" in Storybook code snippets
Dropdown.displayName = 'Dropdown';

export type {
  DropdownButtonProps,
  DropdownHeadingProps,
  DropdownItemProps,
  DropdownListProps,
  DropdownProps,
  DropdownTriggerContextProps,
};
export {
  Dropdown,
  DropdownButton,
  DropdownHeading,
  DropdownItem,
  DropdownList,
  DropdownTrigger,
  DropdownTriggerContext,
};
