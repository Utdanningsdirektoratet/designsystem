import {
  EXPERIMENTAL_Suggestion as DigdirSuggestion,
  EXPERIMENTAL_SuggestionClear as DigdirSuggestionClear,
  EXPERIMENTAL_SuggestionEmpty as DigdirSuggestionEmpty,
  EXPERIMENTAL_SuggestionInput as DigdirSuggestionInput,
  EXPERIMENTAL_SuggestionList as DigdirSuggestionList,
  EXPERIMENTAL_SuggestionOption as DigdirSuggestionOption,
  EXPERIMENTAL_SuggestionToggle as DigdirSuggestionToggle,
  type SuggestionClearProps as DigdirSuggestionClearProps,
  type SuggestionEmptyProps as DigdirSuggestionEmptyProps,
  type SuggestionInputProps as DigdirSuggestionInputProps,
  type SuggestionItem,
  type SuggestionListProps as DigdirSuggestionListProps,
  type SuggestionMultipleProps as DigdirSuggestionMultipleProps,
  type SuggestionOptionProps as DigdirSuggestionOptionProps,
  type SuggestionSingleProps as DigdirSuggestionSingleProps,
  type SuggestionToggleProps as DigdirSuggestionToggleProps,
} from '@digdir/designsystemet-react';
import {
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
  forwardRef,
  useEffect,
} from 'react';
import type { DataSizeProps, WithoutDataAttributes } from '../dataAttributes';
import { patchSuggestionEmptyMatch } from './patchSuggestionEmptyMatch';
import { patchSuggestionSelection } from './patchSuggestionSelection';
import './suggestion.css';
import './translations.css';

// Size is set on `Suggestion`. Suggestion only takes neutral, and `data-color` on `List` or
// `Option` would only recolor the checkboxes of selected options with `multiple`.
type SuggestionClearProps = WithoutDataAttributes<
  DigdirSuggestionClearProps,
  'data-color' | 'data-size'
>;
type SuggestionEmptyProps = WithoutDataAttributes<
  DigdirSuggestionEmptyProps,
  'data-color' | 'data-size'
>;
type SuggestionInputProps = WithoutDataAttributes<
  DigdirSuggestionInputProps,
  'data-color' | 'data-size'
>;
type SuggestionListProps = WithoutDataAttributes<
  DigdirSuggestionListProps,
  'data-color' | 'data-size'
>;
type SuggestionOptionProps = WithoutDataAttributes<
  DigdirSuggestionOptionProps,
  'data-color' | 'data-size'
>;

const SuggestionClear = DigdirSuggestionClear as ForwardRefExoticComponent<
  SuggestionClearProps &
    RefAttributes<ComponentRef<typeof DigdirSuggestionClear>>
>;
const SuggestionEmpty = DigdirSuggestionEmpty as ForwardRefExoticComponent<
  SuggestionEmptyProps &
    RefAttributes<ComponentRef<typeof DigdirSuggestionEmpty>>
>;
const SuggestionInput = DigdirSuggestionInput as ForwardRefExoticComponent<
  SuggestionInputProps &
    RefAttributes<ComponentRef<typeof DigdirSuggestionInput>>
>;
const SuggestionList = DigdirSuggestionList as ForwardRefExoticComponent<
  SuggestionListProps & RefAttributes<ComponentRef<typeof DigdirSuggestionList>>
>;
const SuggestionOption = DigdirSuggestionOption as ForwardRefExoticComponent<
  SuggestionOptionProps &
    RefAttributes<ComponentRef<typeof DigdirSuggestionOption>>
>;

type SuggestionToggleProps = Omit<
  DigdirSuggestionToggleProps,
  'aria-label' | 'data-color' | 'data-size'
> & {
  /**
   * Aria label for the toggle button
   * @default `--dsc-suggestion-sr-toggle` ("Valg" in bokmål)
   */
  'aria-label'?: string;
};

/* Digdir's toggle defaults `aria-label` to "Valg" regardless of language. u-combobox fills
   in an empty `aria-label` from `--dsc-suggestion-sr-toggle` / `data-sr-toggle`, so pass ""
   instead to let the label follow `lang` like the other screen reader texts. */
const SuggestionToggle = forwardRef<
  ComponentRef<typeof DigdirSuggestionToggle>,
  SuggestionToggleProps
>(function SuggestionToggle({ 'aria-label': ariaLabel = '', ...rest }, ref) {
  return <DigdirSuggestionToggle {...rest} aria-label={ariaLabel} ref={ref} />;
});

type SuggestionDisplayProps = {
  /**
   * How selected items are displayed when `multiple` is true.
   *
   * - `chips` renders removable chips for each selected item (default)
   * - `count` hides chips and shows a count label (e.g. "2 valgt")
   *
   * Customize the label text with the `--dsc-suggestion-count-label` CSS variable.
   *
   * @default 'chips'
   */
  display?: 'chips' | 'count';
};

type SuggestionSingleProps = Omit<DigdirSuggestionSingleProps, 'data-color'> &
  SuggestionDisplayProps;
type SuggestionMultipleProps = Omit<
  DigdirSuggestionMultipleProps,
  'data-color'
> &
  SuggestionDisplayProps;
type SuggestionProps = (SuggestionSingleProps | SuggestionMultipleProps) &
  DataSizeProps;

const SuggestionBase = forwardRef<
  ComponentRef<typeof DigdirSuggestion>,
  SuggestionProps
>(function Suggestion({ display = 'chips', ...rest }, ref) {
  const multiple = 'multiple' in rest && rest.multiple === true;

  useEffect(patchSuggestionSelection, []);
  useEffect(patchSuggestionEmptyMatch, []);

  return (
    <DigdirSuggestion
      {...(rest as DigdirSuggestionSingleProps)}
      data-display={multiple && display === 'count' ? 'count' : undefined}
      ref={ref}
    />
  );
});

const Suggestion: ForwardRefExoticComponent<
  SuggestionProps & RefAttributes<ComponentRef<typeof DigdirSuggestion>>
> & {
  Clear: typeof SuggestionClear;
  Empty: typeof SuggestionEmpty;
  Input: typeof SuggestionInput;
  List: typeof SuggestionList;
  Option: typeof SuggestionOption;
  Toggle: typeof SuggestionToggle;
} = Object.assign(SuggestionBase, {
  Clear: SuggestionClear,
  Empty: SuggestionEmpty,
  Input: SuggestionInput,
  List: SuggestionList,
  Option: SuggestionOption,
  Toggle: SuggestionToggle,
});

Suggestion.displayName = 'Suggestion';
SuggestionClear.displayName = 'Suggestion.Clear';
SuggestionEmpty.displayName = 'Suggestion.Empty';
SuggestionInput.displayName = 'Suggestion.Input';
SuggestionList.displayName = 'Suggestion.List';
SuggestionOption.displayName = 'Suggestion.Option';
SuggestionToggle.displayName = 'Suggestion.Toggle';

export {
  Suggestion,
  SuggestionClear,
  type SuggestionClearProps,
  SuggestionEmpty,
  type SuggestionEmptyProps,
  SuggestionInput,
  type SuggestionInputProps,
  type SuggestionItem,
  SuggestionList,
  type SuggestionListProps,
  type SuggestionMultipleProps,
  SuggestionOption,
  type SuggestionOptionProps,
  type SuggestionProps,
  type SuggestionSingleProps,
  SuggestionToggle,
  type SuggestionToggleProps,
};
