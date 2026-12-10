import {
  Tabs as DigdirTabs,
  TabsList as DigdirTabsList,
  type TabsListProps as DigdirTabsListProps,
  TabsPanel as DigdirTabsPanel,
  type TabsPanelProps as DigdirTabsPanelProps,
  type TabsProps as DigdirTabsProps,
  TabsTab as DigdirTabsTab,
  type TabsTabProps as DigdirTabsTabProps,
} from '@digdir/designsystemet-react';
import './tabs.css';
import {
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
  forwardRef,
} from 'react';
import type { WithoutDataAttributes } from '../dataAttributes';

type TabsProps = Omit<DigdirTabsProps, 'data-color'> & {
  /**
   * Change the color scheme of the tabs
   */
  'data-color'?: 'neutral' | 'accent';
  /**
   * Change the visual style of the tabs
   * @default undefined
   */
  variant?: 'default' | 'card';
};

// Color and size are set on `Tabs`.
type TabsListProps = WithoutDataAttributes<
  DigdirTabsListProps,
  'data-color' | 'data-size'
>;
type TabsTabProps = WithoutDataAttributes<
  DigdirTabsTabProps,
  'data-color' | 'data-size'
>;
type TabsPanelProps = WithoutDataAttributes<
  DigdirTabsPanelProps,
  'data-color' | 'data-size'
> & {
  /**
   * Change the visual style of the panel
   * @default undefined
   */
  variant?: 'default' | 'card';
};

const TabsList = DigdirTabsList as ForwardRefExoticComponent<
  TabsListProps & RefAttributes<ComponentRef<typeof DigdirTabsList>>
>;
const TabsTab = DigdirTabsTab as ForwardRefExoticComponent<
  TabsTabProps & RefAttributes<ComponentRef<typeof DigdirTabsTab>>
>;

const TabsPanel = forwardRef<
  ComponentRef<typeof DigdirTabsPanel>,
  TabsPanelProps
>(function TabsPanel({ variant, ...rest }, ref) {
  return <DigdirTabsPanel ref={ref} data-variant={variant} {...rest} />;
});

const Tabs = Object.assign(
  forwardRef<ComponentRef<typeof DigdirTabs>, TabsProps>(function Tabs(
    { variant, ...rest },
    ref,
  ) {
    return <DigdirTabs ref={ref} data-variant={variant} {...rest} />;
  }),
  {
    displayName: 'Tabs',
    List: TabsList,
    Tab: TabsTab,
    Panel: TabsPanel,
  },
);

export type { TabsListProps, TabsPanelProps, TabsProps, TabsTabProps };
export { Tabs, TabsList, TabsPanel, TabsTab };
