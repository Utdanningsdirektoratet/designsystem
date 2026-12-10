import {
  Select as DigdirSelect,
  SelectOptgroup as DigdirSelectOptgroup,
  type SelectOptgroupProps as DigdirSelectOptgroupProps,
  SelectOption as DigdirSelectOption,
  type SelectOptionProps as DigdirSelectOptionProps,
  type SelectProps as DigdirSelectProps,
} from '@digdir/designsystemet-react';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithoutDataAttributes } from '../dataAttributes';

// Form fields only come in the neutral color.
type SelectProps = Omit<DigdirSelectProps, 'readOnly' | 'data-color'>;
// Native `<optgroup>` and `<option>` elements, which take their look from the `Select`.
type SelectOptgroupProps = WithoutDataAttributes<
  DigdirSelectOptgroupProps,
  'data-color' | 'data-size'
>;
type SelectOptionProps = WithoutDataAttributes<
  DigdirSelectOptionProps,
  'data-color' | 'data-size'
>;

const SelectOptgroup = DigdirSelectOptgroup as ForwardRefExoticComponent<
  SelectOptgroupProps & RefAttributes<ComponentRef<typeof DigdirSelectOptgroup>>
>;
const SelectOption = DigdirSelectOption as ForwardRefExoticComponent<
  SelectOptionProps & RefAttributes<ComponentRef<typeof DigdirSelectOption>>
>;

const Select = DigdirSelect as ForwardRefExoticComponent<
  SelectProps & RefAttributes<ComponentRef<typeof DigdirSelect>>
> & {
  Optgroup: typeof SelectOptgroup;
  Option: typeof SelectOption;
};

// For some reason this fixes "ComponentSubcomponent" -> "Component.Subcomponent" in Storybook code snippets
Select.displayName = 'Select';

export type { SelectOptgroupProps, SelectOptionProps, SelectProps };
export { Select, SelectOptgroup, SelectOption };
