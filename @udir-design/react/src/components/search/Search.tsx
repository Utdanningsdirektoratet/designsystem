import '../suggestion/translations.css';
import './search.css';
import {
  Search as DigdirSearch,
  SearchButton as DigdirSearchButton,
  type SearchButtonProps as DigdirSearchButtonProps,
  SearchClear as DigdirSearchClear,
  type SearchClearProps as DigdirSearchClearProps,
  SearchInput as DigdirSearchInput,
  type SearchInputProps as DigdirSearchInputProps,
  type SearchProps as DigdirSearchProps,
} from '@digdir/designsystemet-react';
import type {
  ComponentPropsWithoutRef,
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithDataColor, WithoutDataAttributes } from '../dataAttributes';

// Size is set on `Search`. `data-color` only changes `Search.Button`: on the input and the clear
// button it has no visible effect, and on `Search` it doesn't reach the button.
type SearchProps = Omit<DigdirSearchProps, 'data-color'>;
type SearchButtonProps = WithoutDataAttributes<
  WithDataColor<DigdirSearchButtonProps, 'neutral' | 'danger'>,
  'data-size'
>;
type SearchClearProps = WithoutDataAttributes<
  DigdirSearchClearProps,
  'data-color' | 'data-size'
>;
type SearchInputProps = WithoutDataAttributes<
  DigdirSearchInputProps,
  'data-color' | 'data-size'
>;

// Typed from the component itself, because digdir's `SearchButtonProps` leaves out the
// `variant="tertiary"` that the component takes.
const SearchButton = DigdirSearchButton as ForwardRefExoticComponent<
  WithoutDataAttributes<
    WithDataColor<
      ComponentPropsWithoutRef<typeof DigdirSearchButton>,
      'neutral' | 'danger'
    >,
    'data-size'
  > &
    RefAttributes<ComponentRef<typeof DigdirSearchButton>>
>;
const SearchClear = DigdirSearchClear as ForwardRefExoticComponent<
  SearchClearProps & RefAttributes<ComponentRef<typeof DigdirSearchClear>>
>;
const SearchInput = DigdirSearchInput as ForwardRefExoticComponent<
  SearchInputProps & RefAttributes<ComponentRef<typeof DigdirSearchInput>>
>;

const Search = DigdirSearch as ForwardRefExoticComponent<
  SearchProps & RefAttributes<ComponentRef<typeof DigdirSearch>>
> & {
  Button: typeof SearchButton;
  Clear: typeof SearchClear;
  Input: typeof SearchInput;
};

// For some reason this fixes "ComponentSubcomponent" -> "Component.Subcomponent" in Storybook code snippets
Search.displayName = 'Search';

export type {
  SearchButtonProps,
  SearchClearProps,
  SearchInputProps,
  SearchProps,
};
export { Search, SearchButton, SearchClear, SearchInput };
