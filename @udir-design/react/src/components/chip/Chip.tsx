import './chip.css';
import {
  Chip as DigdirChip,
  ChipButton as DigdirChipButton,
  type ChipButtonProps as DigdirChipButtonProps,
  ChipCheckbox as DigdirChipCheckbox,
  type ChipCheckboxProps as DigdirChipCheckboxProps,
  ChipRadio as DigdirChipRadio,
  type ChipRadioProps as DigdirChipRadioProps,
  ChipRemovable as DigdirChipRemovable,
  type ChipRemovableProps as DigdirChipRemovableProps,
} from '@digdir/designsystemet-react';
import type { Color } from '@digdir/designsystemet-types';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithDataColor } from '../dataAttributes';

type ChipButtonProps = WithDataColor<DigdirChipButtonProps, Color>;
type ChipCheckboxProps = WithDataColor<DigdirChipCheckboxProps, Color>;
type ChipRadioProps = WithDataColor<DigdirChipRadioProps, Color>;
type ChipRemovableProps = WithDataColor<DigdirChipRemovableProps, Color>;

const ChipButton = DigdirChipButton as ForwardRefExoticComponent<
  ChipButtonProps & RefAttributes<ComponentRef<typeof DigdirChipButton>>
>;
const ChipCheckbox = DigdirChipCheckbox as ForwardRefExoticComponent<
  ChipCheckboxProps & RefAttributes<ComponentRef<typeof DigdirChipCheckbox>>
>;
const ChipRadio = DigdirChipRadio as ForwardRefExoticComponent<
  ChipRadioProps & RefAttributes<ComponentRef<typeof DigdirChipRadio>>
>;
const ChipRemovable = DigdirChipRemovable as ForwardRefExoticComponent<
  ChipRemovableProps & RefAttributes<ComponentRef<typeof DigdirChipRemovable>>
>;

const Chip = DigdirChip as {
  Button: typeof ChipButton;
  Checkbox: typeof ChipCheckbox;
  Radio: typeof ChipRadio;
  Removable: typeof ChipRemovable;
};

// This doesn't help with Storybook's code preview for some reason, it's still displayed as ChipButton etc :(
Chip.Button.displayName = 'Chip.Button';
Chip.Checkbox.displayName = 'Chip.Checkbox';
Chip.Radio.displayName = 'Chip.Radio';
Chip.Removable.displayName = 'Chip.Removable';

export type {
  ChipButtonProps,
  ChipCheckboxProps,
  ChipRadioProps,
  ChipRemovableProps,
};
export { Chip, ChipButton, ChipCheckbox, ChipRadio, ChipRemovable };
