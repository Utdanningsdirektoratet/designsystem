import {
  List as DigdirList,
  ListItem as DigdirListItem,
  type ListItemProps as DigdirListItemProps,
  ListOrdered as DigdirListOrdered,
  type ListOrderedProps as DigdirListOrderedProps,
  ListUnordered as DigdirListUnordered,
  type ListUnorderedProps as DigdirListUnorderedProps,
} from '@digdir/designsystemet-react';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithoutDataAttributes } from '../dataAttributes';

type ListOrderedProps = Omit<DigdirListOrderedProps, 'data-color'>;
type ListUnorderedProps = Omit<DigdirListUnorderedProps, 'data-color'>;
// Size is set on the list. List items have no color of their own.
type ListItemProps = WithoutDataAttributes<
  DigdirListItemProps,
  'data-color' | 'data-size'
>;

const ListOrdered = DigdirListOrdered as ForwardRefExoticComponent<
  ListOrderedProps & RefAttributes<ComponentRef<typeof DigdirListOrdered>>
>;
const ListUnordered = DigdirListUnordered as ForwardRefExoticComponent<
  ListUnorderedProps & RefAttributes<ComponentRef<typeof DigdirListUnordered>>
>;
const ListItem = DigdirListItem as ForwardRefExoticComponent<
  ListItemProps & RefAttributes<ComponentRef<typeof DigdirListItem>>
>;

// Without the annotation, `List.Item`, `List.Ordered` and `List.Unordered` would be intersected
// with @digdir/designsystemet-react's own components and keep their `data-color` and `data-size`.
const List: {
  Item: typeof ListItem;
  Ordered: typeof ListOrdered;
  Unordered: typeof ListUnordered;
} = Object.assign(DigdirList, {
  Item: ListItem,
  Ordered: ListOrdered,
  Unordered: ListUnordered,
});

// For some reason this fixes "ComponentSubcomponent" -> "Component.Subcomponent" in Storybook code snippets
List.Unordered.displayName = 'List.Unordered';
// This no longer works??? Sjekke etter påsken
List.Ordered.displayName = 'List.Ordered';
List.Item.displayName = 'List.Item';

export type { ListItemProps, ListOrderedProps, ListUnorderedProps };
export { List, ListItem, ListOrdered, ListUnordered };
