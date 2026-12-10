# Storybook 11 upgrade status

## Approved prop tables

Props tables on docs pages. `useDrilldownTable` has none: it takes a `ref` as its only argument, so there are no options to list, and its "Bruk" section explains the argument.

### Components

- [x] Alert
  - [x] Alert.Heading
- [x] Avatar
- [x] Badge
  - [x] Badge.Position
- [x] Breadcrumbs
  - [x] Breadcrumbs.Item
  - [x] Breadcrumbs.Link
  - [x] Breadcrumbs.List
- [x] Button
- [x] Card
  - [x] Card.Block
- [x] Checkbox
- [x] Chip (main table: `Chip.Button`)
  - [x] Chip.Checkbox
  - [x] Chip.Radio
  - [x] Chip.Removable
- [x] DemoBanner
- [x] Details
  - [x] Details.Content
  - [x] Details.Summary
- [x] Dialog
- [x] Divider (no longer has a props table)
- [x] Dropdown
  - [x] Dropdown.Button
  - [x] Dropdown.Heading
  - [x] Dropdown.Trigger
  - [x] Dropdown.TriggerContext
- [x] ErrorSummary
  - [x] ErrorSummary.Heading
  - [x] ErrorSummary.Item
  - [x] ErrorSummary.Link
  - [x] ErrorSummary.List
- [x] Field
  - [x] Field.Counter
- [x] FieldNecessity
- [x] Fieldset
- [x] FileUpload (main table: `FileUpload.Trigger`)
  - [x] FileUpload.DownloadButton
  - [x] FileUpload.Dropzone
  - [x] FileUpload.FileSize
  - [x] FileUpload.Item
  - [x] FileUpload.ItemButton
  - [x] FileUpload.List
- [x] Footer
  - [x] Footer.Item
  - [x] Footer.List
- [x] FormNavigation
  - [x] FormNavigation.Group
  - [x] FormNavigation.Step
- [x] FormSummary
  - [x] FormSummary.Field
  - [x] FormSummary.Fields
  - [x] FormSummary.Section
- [x] Header
  - [x] Header.Menu
  - [x] Header.Menu.Link
  - [x] Header.MenuButton
  - [x] Header.Navigation
  - [x] Header.Navigation.Item
  - [x] Header.Search
  - [x] Header.ThemeMenuButton
  - [x] Header.UserButton
- [x] Heading
- [x] Input
- [x] Label
- [x] Link
- [x] List (main table: `List.Unordered`)
  - [x] List.Item
  - [x] List.Ordered
- [x] Logo
- [x] LogoSymbol
- [x] Pagination
  - [x] Pagination.Button
  - [x] Pagination.Item
  - [x] Pagination.List
- [x] Paragraph
- [x] Popover
  - [x] Popover.Trigger
  - [x] Popover.TriggerContext
- [x] ProgressBar
- [x] Prose
- [x] Radio
- [x] ReadMore
- [x] Search
  - [x] Search.Button
  - [x] Search.Clear
  - [x] Search.Input
- [x] Select
  - [x] Select.Optgroup
  - [x] Select.Option
- [x] Skeleton
- [x] SkipLink
- [x] Spinner
- [x] Suggestion
  - [x] Suggestion.Clear
  - [x] Suggestion.Empty
  - [x] Suggestion.Input
  - [x] Suggestion.List
  - [x] Suggestion.Option
  - [x] Suggestion.Toggle
- [x] Switch
- [x] Table
  - [x] Table.Body
  - [x] Table.Cell
  - [x] Table.Foot
  - [x] Table.Head
  - [x] Table.HeaderCell
  - [x] Table.Row
- [x] TableOfContents
- [x] Tabs
  - [x] Tabs.List
  - [x] Tabs.Panel
  - [x] Tabs.Tab
- [x] Tag
- [x] Textarea
- [x] Textfield
- [x] ToggleGroup
  - [x] ToggleGroup.Item
- [x] Tooltip
- [x] ValidationMessage

### Hooks

- [x] useCheckboxGroup
- [x] useFormNavigation
- [x] usePagination
- [x] useRadioGroup
- [x] useTableOfContents
- [x] useFileUpload

## Approved code examples

Docs pages with at least one code panel, Storybook's own or the tabs of a story with CSS. Every story on them now shows Storybook 11's generated snippet, starting with the imports that story uses.

### Components

- [ ] Alert
- [ ] Avatar
- [ ] Badge
- [ ] Breadcrumbs
- [ ] Button
- [ ] Card
- [ ] Checkbox
- [ ] Chip
- [ ] DemoBanner
- [ ] Details
- [ ] Dialog
- [ ] Divider
- [ ] Dropdown
- [ ] ErrorSummary
- [ ] Field
- [ ] FieldNecessity
- [ ] Fieldset
- [ ] FileUpload
- [ ] Footer
- [ ] FormNavigation
- [ ] FormSummary
- [ ] Header
- [ ] Input
- [ ] Link
- [ ] List
- [ ] Logo
- [ ] Pagination
- [ ] Popover
- [ ] ProgressBar
- [ ] Radio
- [ ] ReadMore
- [ ] Search
- [ ] Select
- [ ] Skeleton
- [ ] SkipLink
- [ ] Spinner
- [ ] Suggestion
- [ ] Switch
- [ ] Table
- [ ] TableOfContents
- [ ] Tabs
- [ ] Tag
- [ ] Textarea
- [ ] Textfield
- [ ] ToggleGroup
- [ ] Tooltip
- [ ] Typography

### Hooks

- [ ] useCheckboxGroup
- [ ] useDrilldownTable
- [ ] useFileUpload
- [ ] useFormNavigation
- [ ] usePagination
- [ ] useRadioGroup
- [ ] useTableOfContents

### Patterns

- [ ] Demoversjon av tjenester
- [ ] Disabled og ReadOnly
- [ ] Feilmeldinger
- [ ] Informasjonskapsler
- [ ] Merking av lenker
- [ ] Systemvarsler
- [ ] Tabeller/Ekspanderende rader
- [ ] Tabeller/Filtrering
- [ ] Tabeller/Sidevisning
- [ ] Tabeller/Sortering

## TODO: Check code examples

- [x] `advancedCodeDocs` and `formatReactSource` are removed, with `.storybook/utils/sourceTransformers.ts` and the `type-fest` devDependency only they used. Compared with every code panel captured in Firefox before the change, 241 of Storybook's own and 84 in the tabs of stories with CSS (ignoring quotes and line breaks, and reading the larger differences), the generated snippets of those stories show the same code, with the args written out instead of `{...args}`, the repo's single quotes, and the imports. The CSS tabs are unchanged. `docs.source.type: 'dynamic'` in `.storybook/docs/parameters.ts` makes every story use the generated snippet: before, a story whose `render` takes no args (23 panels, e.g. useTableOfContents and the Alert live region) showed the whole `meta.story({ … })` object, `play` function included
- [x] Imports in snippets: `.storybook/utils/storyDocsImports.ts` (`experimental_storyDocsProvider`) gives each snippet the imports its own code uses, instead of the story file's imports. Names from this package come from the entry point that exports them (`@udir-design/react`, `/beta`, `/alpha`, `/beta/utilities` or `/alpha/utilities`, read from `package.json` with TypeScript), other packages such as `react`, `react-dropzone` and `@udir-design/icons` keep their own import. It also leaves out action spies (`onClick={fn()}`), and the build log lists snippets that use names an app can't import. Live snippets keep the imports when controls change (checked in Firefox). Stories with CSS put `import './story.css'` after the package imports
- [x] Check in the UI whether server-generated snippets update when args change. MIGRATION.md says they don't in 11.0, but the 11.0.3 code suggests they might
- [x] Stories whose snippet was missing or wrong because they reuse another story's `render` (`render: Preview.input.render`, `meta.story(base)` or `.extend`) now share a top-level render function, which Storybook can resolve: useCheckboxGroup and useRadioGroup (Group, Outline, WithError, ReadOnly, Disabled), Card WithLink, Chip Nowrap/Wrap, Select Disabled/ReadOnly, Suggestion Preview/Creatable/Multiple, Switch Group/Outline, TableOfContents Automatic, ToggleGroup Primary/Secondary and Tabeller/Filtrering WithChips. usePagination keeps the current page in `useState` instead of Storybook's `useArgs`
- [x] Values and helpers the snippet uses but doesn't define: `.storybook/utils/storySupportCode.ts` reads, per story, the code its `render` and args use besides components and packages. Declarations from the story file itself (`DATA_PLACES`, `studentsImg`, `dummyData` and the like, with the types they use) are written into the snippet after its imports, as long as the snippet uses them. Names from local modules in `src` or `.storybook` get an import in the snippet (`import { schools } from './schools';`, `import styles from './sidevisning-preview.module.css';`) and a tab next to the story's code, which `storySupportFilesPlugin.ts` passes in `parameters.udirSupportFiles`, so Storybook's own Code panel and the manifests stay without them. Assets such as the PDF in FileUpload only get an import. Action spies in declarations (`const onSubmit = fn((e) => …)`) are written as the function they wrap. Chip uses `useId` instead of `ctx.id`, and Systemvarsler uses `ArrowCirclepathIcon` from `@udir-design/icons` instead of `RefreshIcon` from `@storybook/icons`
- [x] The "CSS kildekode" buttons (`CodeToggle`) under the Tabeller/Filtrering and Sidevisning examples are removed, with `CodeToggle` itself: the tabs show those CSS modules now, and WithDialog also gets `filtering-preview.module.css`, whose classes it uses. The helper components `ActiveFilters` and `Status` are in the snippets too. This changes what DESIGN-763 proposes (moving the CSS to `parameters.css`); the unused classes it lists are still there
- [ ] Left out on purpose: declarations over 300 lines (the `Laering3` illustration in DemoBanner and Demoversjon av tjenester), other story files, and the demo apps in `demo-pages`. The build log lists the snippets that use names nothing gives them
- [ ] Hook stories print `useCheckboxGroup({ ...args })`, so the snippet doesn't show the options the story passes, such as `name` and `error`. Component stories get their args written out
- [ ] Storybook doesn't wrap an arrow function's JSX in parentheses (`const Preview = () => <Field>`), and args written into a template keep the line they replace (`id="textfield-controlled" autoComplete="off"`). Reformatting in the provider would break the templates that live snippets fill in
- [ ] Stories only for tests have no snippet: the pseudo-state stories (Button, Details), Header `*Test`, Textarea Focused and ToggleGroup SecondaryOnlyIcons. They aren't on docs pages

## TODO: Fix sidebar issues

- [x] Restore missing icons on roots: Storybook 11 puts the label in a `display: block` span, so the icon span was inline and 0 px wide. `renderLabel` now wraps the icon and the label in a flex row (`.uds-sb-label` in `manager.css`)
- [x] Fix alignment of alpha/beta tags: the same wrapper lets `margin-left: auto` push the tag to the right again. In `storybook dev`, rows have a context menu, which it shows on hover and focus. There, the tag keeps 34 px from the edge as in Storybook 10, and in rows with a tag the menu is laid over that margin (`position: absolute`), so the tag doesn't move on hover. Static builds have no context menu, so the tag keeps 6 px. Storybook 11 truncates long labels with an ellipsis where Storybook 10 wrapped them ("Disabled og ReadO…" next to the tag)
- [x] Stories showed in the sidebar of the static build: Storybook 11 [removed `sidebar.filters`](https://github.com/storybookjs/storybook/blob/next/MIGRATION.md#tag-filtering-api) from `addons.setConfig` (still in its types), so `udir-production-docs-only` did nothing. `manager.tsx` now registers it with `api.setFilter`. Components whose stories are all hidden show as a single docs page again
- [x] Clicking a "component" (e.g. Article Demo or the actual components under "Komponenter") no longer opens the first docs page (or first story if no docs). Storybook 11 does this [on purpose](https://github.com/storybookjs/storybook/blob/next/code/core/src/manager/components/sidebar/Tree.tsx): a branch only expands or collapses. With the filter fixed, it only affects the static build's Demosider entries and the patterns with sub-pages (Informasjonskapsler, Systemvarsler, Tabeller), plus every component in `storybook dev`. Kept as Storybook 11 does it. `renderLabel`'s `item.type = 'component'` for pattern groups had no effect any more and is removed

## TODO: Props in the component manifest

`npx storybook tools docs show --id <id>`, which the `/component-docs` agent skill uses, and `manifests/components.html` in the build print the props from the raw React Component Meta data (`reactComponentMeta` in `services/core/docgen/<id>.json`), not the props tables' `argTypes`. `normalizeDocgen.ts` only changes `argTypes`, so the manifest still lists `popover`, `popovertarget`, `focusgroup`, `focusgroupstart` and `data-color-scheme`. The raw data keeps the deprecation notices (with the patch, e.g. Label `weight` has `jsDocTags.deprecated`), but `docs show` doesn't print them.

- [ ] Find out whether Storybook 11 lets us change the manifest's props, or whether the hook should also change `reactComponentMeta`
- [ ] Check whether the deployed Storybook serves `manifests/`
- [ ] Use the docgen JSON for a check that catches changes to our props, such as the `data-color` and `data-size` types that widened unnoticed with the Designsystemet 1.20–1.23 updates. Storybook 10 only had the props as `__docgenInfo` inside the JS bundles; Storybook 11 writes every component's props to JSON in the build

## Pending decisions

### Missing prop descriptions

39 tables had no description for `data-size` and/or `data-color`, as in Storybook 10. Most of these props came only from `src/html.ts`, which has no JSDoc; TableOfContents (`data-color`) and FileUpload.List/Item (`data-size`) declared their own type without JSDoc. `data-color` only sets the `--ds-color-*` custom properties, so it is only visible on a component whose own CSS uses the generic tokens, or on content that does. The theme resets Breadcrumbs, Button, Field, Input, Link, Pagination, Suggestion and ToggleGroup without their own `data-color` to neutral, so those never take a color from an ancestor.

Implemented in the working tree (helpers in `src/components/dataAttributes.ts`: `WithDataColor`, `WithoutDataAttributes`, `DataSizeProps`). The CSS changes were confirmed with the team. After the changes, every props table has a description for `data-size`/`data-color`, and no component adds a `string & {}` fallback of its own to `data-color` (without the theme types, `Color` and `SeverityColors` are still `string`).

`data-color`:

- Rule: a component that takes `data-color` uses the theme types (`Color`, `SeverityColors`) or a subset, without adding a `string & {}` fallback. With the theme types, it only accepts theme colors; without them, `Color` and `SeverityColors` are `string`. Only the `data-color` of plain HTML elements, through `src/html.ts`, adds the fallback, so it accepts any string even with the theme types.
- `Color` with the description, through `WithDataColor`: Prose. It is not a subcomponent and can wrap any content, so it can set the color for what's inside. Its own CSS has no color tokens, so `data-color` only colors content that uses the generic tokens without the theme's reset (e.g. Card, Details, Table); buttons, links and form fields stay neutral unless they get their own `data-color`.

- Removed from the props type, so it is not in the props table. The attribute still works in JSX, since TypeScript does not check undeclared hyphenated attributes:
  - Fixed colors: Divider, Skeleton (neutral), DemoBanner (warning), Footer (accent), FieldNecessity (info/warning), Logo, LogoSymbol (no color tokens)
  - Color set on the parent, or a part where a color of its own doesn't fit: Alert.Heading (Alert's severity), Breadcrumbs.Link/List/Item (neutral by default), Card.Block, Details.Summary/Content, Dropdown.Heading, ErrorSummary.Heading/Item/Link/List, FileUpload.Trigger, FileUpload.FileSize, Footer.List, FormSummary.Section/Fields/Field, List.Item, Pagination.List/Item, Select.Option/Optgroup (native elements), Table.Head/Body/Foot/Row/Cell/HeaderCell, Tabs.List/Tab/Panel, ToggleGroup.Item (ToggleGroup only takes neutral since `8dd9bf3f5`). In some Table and Tabs variants these parts use generic tokens on themselves (tinted header cells in `table.css`, the card panel in `tabs.css`), which is how the parent's `data-color` reaches them, so their CSS stays as it is
  - No visible effect on their usual content: Heading, Paragraph, Search.Input, Search.Clear (checked in Firefox, idle and focused). `Search` itself had no `data-color` already in 1.4.0, and in Firefox a `data-color` on it doesn't reach `Search.Button`
  - Suggestion.Clear/Empty/Input/List/Option: Suggestion only takes neutral since `8dd9bf3f5` ("fix: reduce color choices for a number of components"), which removed `data-color` from `Suggestion` itself. Measured in Firefox: on List or Option, `data-color` recolors only the checkboxes of selected options with `multiple`, not the chips or the selected option's background, while on `Suggestion` it recolors all three. On Clear, Empty and Input it has no visible effect (idle, list open)
  - Generic tokens in their own CSS, changed to explicit neutral tokens so `data-color` no longer recolors them:
    - FileUpload.Dropzone: the card's border, background, text and drag backgrounds, partly from Digdir's `card.css` (`fileUpload.css`)
    - ReadMore: the content line (`readMore.css`)
    - FormNavigation, FormNavigation.Group/Step: Step and Group summary hover, the active step label and the connecting lines (`formNavigation.css`)
    - Header, Header.Navigation: the header and menu backgrounds and the search placeholder/hover (`header.css`). The user button keeps its generic tokens, since it sets its own `data-color` (`neutral`/`accent`), and the navigation links' underline is resolved on the link, which the theme resets to neutral

    Checked in Firefox, light and dark, idle, hover and (for the dropzone) drag states, by comparing every computed color inside the component with the build before the change: the default look is unchanged, and with `data-color="accent"` or `"danger"` it now matches the default.

- TableOfContents: already `Color` (same as 1.4.0), now with the description.
- Spinner: `Color` with the description, through `WithDataColor`. 1.4.0 did not declare `data-color` at all, since Digdir's props come from the `svg` element, which neither `DefaultProps` nor `src/html.ts` covers; JSX accepted any string as an undeclared attribute. `Spinner.mdx` documents all theme colors

`data-size`:

- `Size | (string & {})` with the description, through `DataSizeProps`: DemoBanner, FieldNecessity, Logo, LogoSymbol, Prose, Skeleton, Suggestion. Widened from their own `Size` (not breaking), so custom size modes such as `data-size="auto"` from "Størrelser og responsivitet" type-check everywhere: FileUpload.List, FileUpload.Trigger/Dropzone, Footer, FormNavigation, Header, ProgressBar, ReadMore. The components that already got the description through the former `DataAttributeProps` keep it (Footer.List, FormNavigation.Group/Step). Only Avatar, Spinner, Paragraph and the Heading family keep their own lists, since there `data-size` is the component's size, not the size mode
  - Skeleton: measured in Firefox with `data-size` on the skeleton itself. `rectangle` and `circle` without `width`/`height` change size (`height`/`width: 1.3em` in Digdir's `skeleton.css`: 21, 23 and 27 px for `sm`, none and `lg`), as does a `rectangle` with children (147×24, 165×27, 193×32). `text` itself does not change, alone or with a plain `<span>` child: `.ds-skeleton[data-variant=text] { font-size: .8em }` overrides the `font-size` that `[data-size]` sets, so it stays relative to the parent. Its descendants still inherit `--ds-size`, so children that use the `--ds-size-*` variables (e.g. `.ds-button` padding and height) can still resize
- Removed from the props type:
  - Divider: the line itself does not change; only its `margin-block: .5em` in Digdir's `divider.css` follows `data-size`
  - Set on the parent component: Breadcrumbs.Link/List/Item, Card.Block, Details.Summary/Content, ErrorSummary.Item/Link/List, FileUpload.FileSize, FileUpload.Item (items with different sizes in one list would look strange), FormSummary.Section/Fields/Field (sections or groups of fields with different sizes would look strange), Header.Menu/Menu.Link/MenuButton/Navigation/Navigation.Item/Search/ThemeMenuButton/UserButton (the menu is placed below the header with `--udsc-header-height`, which `header.css` calculates again on any element with `data-size`), List.Item, Pagination.List/Item, Search.Button/Clear/Input, Select.Optgroup/Option, Suggestion.Clear/Empty/Input/List/Option/Toggle (each part changes size on its own, so mixed sizes are possible), Table.Head/Body/Foot/Row/Cell/HeaderCell, Tabs.List/Tab/Panel, ToggleGroup.Item

  The attribute still works in JSX, and a component still gets its size from `data-size` on any ancestor.

Declaration files: `Prose` is annotated with its named props type. Without the annotation, TypeScript wrote `Color` into the declaration file as it resolves with this repo's theme types (`keyof ColorDefinitions`), which leaves no colors for apps without the theme types. Checked in the built `dist/`: no declaration file contains `ColorDefinitions`.

`data-color-scheme`: dropped from all props tables by the docgen hook (`GLOBAL_HTML_ATTRIBUTES` in `.storybook/utils/normalizeDocgen.ts`), like `popover` and `focusgroup`. It had no description in any of them, and is mostly useful at the top level. The type is unchanged, so components still accept it. Only Logo.mdx documents it today; a general description (e.g. on "Farger", like `data-size` on "Størrelser og responsivitet") is a backlog task.

### Option order

Options taken from the theme types are sorted alphabetically, because Storybook sorts an interface's keys. Popover.Trigger `type` also changed from `"button" | "submit" | "reset"` to `"submit" | "reset" | "button"`. Accept, or reorder in the docgen hook (`.storybook/utils/normalizeDocgen.ts`).

### Deprecation notices (patched)

Storybook 11's server-side docgen drops every per-prop JSDoc tag except `@default`, so the props tables lost the "Deprecated" notices that Storybook 10 showed (upstream: [#37080](https://github.com/storybookjs/storybook/issues/37080), open; fix PR [#37093](https://github.com/storybookjs/storybook/pull/37093) closed unmerged; not fixed in 11.0.3 or 11.1.0-alpha.0). `patches/@storybook__react@11.0.2.patch` keeps the tags in `extractPropItem` (collected in a `Map`, so a tag named e.g. `constructor` can't hit an inherited property, a bug in PR #37093) and adds them back to the description for the argTypes conversion, as react-docgen-typescript did.

Verified: all 9 props that had a notice in Storybook 10 have it again (Avatar `initials`/`data-initials`, Footer/Header `maxWidth`, Label `weight`, Search.Clear/Suggestion.Clear `aria-label`, Suggestion.List `singular`/`plural`), rendered as "Deprecated: …" in Firefox; no other row changed. A throwaway probe component confirmed that `@constructor` on a prop leaves the component's docs intact, `@ignore` still hides the prop and `@default` still sets the default.

Limit: TypeScript's `getJsDocTags` leaves out the `{type}` of `@param` and `@returns`. A `@param` shows its name and description without the type (e.g. `useCheckboxGroup`'s `onChange` now lists `nextValue` and `currentValue`), and `@returns` is never shown, since Storybook's parser requires a type for it. Storybook 10 got the raw comment, types included. No prop in our components or Digdir's props types uses typed `@param`/`@returns`, so the patch is limited to what we need; preserving the types would mean reading the JSDoc nodes of the declarations.

- [ ] Comment on #37080 that `@deprecated` is affected too
- [ ] Remove the patch when upstream fixes #37080, and check it applies on every Storybook upgrade until then

### Props Storybook 11 leaves out

Storybook 11 leaves out props whose first declaration is in React's large HTML attribute interfaces, and has no equivalent of Storybook 10's `propFilter`. So far we restore lost props in our own types (Textfield, Spinner, Popover.Trigger). Textfield's `role`, which Storybook 10 showed with Digdir's description "Set role, i.e. `switch` when `checkbox` or `radio`", is left out of the table on purpose: Textfield doesn't take `checkbox` or `radio` as `type`, so the description's only example doesn't apply. `role` is still accepted and passed on to the input, where another role such as `combobox` can be valid if the app adds the ARIA behaviour it requires. Choose either:

- Keep fixing it in our types
- Open an upstream issue asking for a `propFilter` equivalent
- `pnpm patch` `@storybook/react` to keep props declared in `@digdir/*` or our own code

### Remaining Fakes

These component Fakes are kept because the real components lose `children` or HTML attributes in the props table:

- Breadcrumbs Item/List
- Chip ×4
- `FakeDropdownTrigger` (could reuse Popover.Trigger's `type`/`command`/`commandfor` declarations)
- Search ×4
- Select ×3
- Table ×7
- Tabs
- Details
- Textarea

The hooks have no Fakes anymore. The server-side docgen reads a hook's options from its first argument when the real hook is `meta.component`. The tables are the same as with the Fakes (compared row by row with the build before the change), except for `useFormNavigation`: its `onChange` and `order` now show the type parameter `TId` (`(nextId: TId, prevId: TId) => void`, `TId[] | [TId, ...TId[]]`) instead of `string`. The page already used `TId` for the return value, and now explains it: without a type argument, TypeScript infers `TId` from `value` and `order`: literal ids such as `value: 'info'` narrow it to those ids, while a `value` typed `string` gives `string` (both checked with `tsc`). Two of its examples called the hook without `<StepId>` and then compared `id` with other ids, which wouldn't compile; they now pass `<StepId>`. `meta.component` only accepts components, so the hook stories have a `@ts-expect-error`. A cast such as `as never` would end up in the component name in `story-docs`, since Storybook takes the name from the source text. The Fakes also leaked their aliases into the generated imports (`import { usePagination as fakeUsePagination }`).

### `data-color` types

Published 1.4.0 (digdir 1.23.0) accepts any string for `data-color` on every component below. Compared with 1.4.0, as tested in a consumer project with TypeScript 6.0.3 and the `@udir-design/react/html` types:

| Components                                                                                                                                          | Type                      | Without theme types | With theme types               | Breaking compared with 1.4.0?                                                                                                |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- | ------------------- | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Avatar, Card, Chip.*, Details, Table, Prose, Badge.Position, Spinner, Tooltip                                                                       | `Color`                   | any string          | only theme colors              | Only with theme types                                                                                                        |
| Popover, Tag                                                                                                                                        | `Color \| SeverityColors` | any string          | only theme and severity colors | Only with theme types                                                                                                        |
| Alert, ValidationMessage, Field.Counter                                                                                                             | `SeverityColors`          | any string          | only severity colors           | Only with theme types                                                                                                        |
| Dropdown.Button/Trigger, Pagination.Button, Popover.Trigger, Search.Button                                                                          | `'neutral' \| 'danger'`   | only these two      | only these two                 | Yes, for everyone                                                                                                            |
| ErrorSummary, Suggestion.Toggle, Select, Textarea, Textfield, and the components under "Removed from the props type" in "Missing prop descriptions" | removed                   |                     |                                | Partly: JSX with `data-color` still compiles, typed props objects (`SelectProps`) and `ComponentProps<…>['data-color']` fail |

"Theme types" means the user's TypeScript program includes `@udir-design/theme`'s types, which extend `ColorDefinitions`/`SeverityColorDefinitions` in `@digdir/designsystemet-types`. That happens through a TS/TSX import of `@udir-design/theme`, a `types` entry in `tsconfig.json` (as in this repo's `tsconfig.lib.json`), a `/// <reference types>` or an import in a `.d.ts` file. Without them, `Color` and `SeverityColors` are `string`.

List.Ordered/Unordered and TableOfContents are not affected: 1.4.0 already did not accept `data-color` on List.Ordered/Unordered, and already limited TableOfContents to `Color`.

`data-size` changes compared with 1.4.0: removed from the components under "Removed from the props type" for `data-size` in "Missing prop descriptions" (partly breaking, as for `data-color`); FileUpload.List, FileUpload.Trigger/Dropzone, Footer, FormNavigation, Header, ProgressBar and ReadMore widened from `Size` to `Size | (string & {})` (not breaking).

Decided and implemented: components that declare the colors they support don't add a `string & {}` fallback, so Tooltip was changed from `Color | (string & {})` to `Color`. Only the `data-color` of plain HTML elements keeps the fallback: `Color | (string & {})` from `src/html.ts`, unchanged from 1.4.0. Components that got `data-color` only from `src/html.ts` or the former `DataAttributeProps` now take `Color` or lost the prop, see "Missing prop descriptions". Checked with a consumer project against the built package: with the theme types, they reject colors outside the theme; without them, `Color` is `string` and any string is accepted, as for the other components with `Color`.

Decided: no `BREAKING CHANGE` footer, since nothing breaks when the components are used as intended. Instead a ⚠️ paragraph in the `fix:` commit for the type changes, following the ⚠️ paragraph about the delete button name on `FileUpload.Item`. Approved commit message:

```text
fix: limit `data-color` and `data-size` to what each component supports

Since the upgrade to Designsystemet 1.20, TypeScript accepted any string for `data-color` on most
components, even in apps that load the theme types from `@udir-design/theme`. Components again
accept only the colors they support: the theme colors, the severity colors, or `neutral` and
`danger` on the buttons in Dropdown, Pagination, Popover and Search. Without the theme types, theme
colors are any string, as before.

Components where `data-color` or `data-size` has no effect, or where it belongs on the parent
component, no longer list it in their props or in the documentation. The subcomponents of
`Suggestion` and `ToggleGroup` no longer list `data-color` either, since these components only
come in neutral. Examples: `data-color` on `Divider`, `Heading`, `Paragraph`, `Select` and
`Textfield`, and `data-size` on `FileUpload.Item` and the subcomponents of `Table` and `Tabs`.
`data-size` now accepts custom size modes on all components that take one, such as `FileUpload`,
`Footer`, `Header` and `ReadMore`. `Spinner` now lists `data-color`, for the theme colors its
documentation shows.

⚠️ In apps with the theme types, a `data-color` outside the theme is now a type error, and so is
any color other than `neutral` or `danger` on the buttons above in every app. Typed props objects
that set a removed `data-color` or `data-size` no longer compile. In JSX, these attributes are
still accepted.
```

The CSS change (Dropzone, ReadMore, FormNavigation and Header no longer change color with `data-color`) goes in a separate `fix:` commit without a ⚠️ paragraph, since the default look is unchanged.

## TODO: Checks left to CI

Chromium can't run locally, so these only run in CI:

- [ ] `pnpm build:storybook`, including Pagefind
- [ ] The `unit` and `storybook` Vitest projects
- [ ] Snapshots, including those edited by hand: Label (no `weight`), Chip Nowrap/Wrap (`useId` gives the radio group a generated name) and Systemvarsler (`ArrowCirclepathIcon`, markup copied from the Chromium snapshots of the icon and of Button)

## TODO: Commits

- [x] Split the work into commits on `origin/main`: the upgrade (with `@types/babel__core`), the agent skills, the `@storybook/react` patch, the neutral CSS fix, the `fix:` for the `data-color`/`data-size` types, the `docs:` for the props tables, and the Label story
- [ ] Drop this status commit before opening the PR
- [ ] Decide whether to drop `chore: add Storybook's agent skills`

## TODO: Cleanup

- [ ] Remove the worktrees `/tmp/udir-sb10` and `/tmp/udir-real`
- [ ] Delete `/tmp/udir-*-build`, `/tmp/udir-*.log`, `/tmp/udir-pub`, `/tmp/udir-sb11-before` and `/tmp/pt`
- [ ] Delete the branch `backup/storybook-11-before-rebase`
- [ ] Don't commit `debug-storybook.log`
