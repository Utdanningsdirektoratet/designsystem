import path from 'node:path';
import * as R from 'ramda';
import type {
  DocgenMiddleware,
  DocgenPayload,
  StrictInputType,
} from 'storybook/internal/types';
import ts from 'typescript';

// Storybook's docgen worker imports this file with Node's own type stripping, so it can only
// import packages: Node does not resolve the `.js` specifiers of the other `.storybook` files.

type ArgTypes = NonNullable<DocgenPayload['argTypes']>;

/**
 * Attributes that `src/html.ts` and `@digdir/designsystemet-react` add to every HTML element.
 * They are not part of any component's own API, so they are documented in prose instead, see
 * Dropdown.mdx, utilities/focusgroup.mdx and, for `data-color-scheme`, Logo.mdx.
 */
const GLOBAL_HTML_ATTRIBUTES = [
  'popover',
  'popovertarget',
  'focusgroup',
  'focusgroupstart',
  'data-color-scheme',
];

/**
 * `@digdir/designsystemet-react`'s alternative spelling of `commandfor` on its buttons, which
 * already have a `commandfor` row.
 */
const ALIASES = ['commandFor'];

/** How React Component Meta prints `(string & {})`, which lets a prop take any string. */
const ANY_STRING = '(string & {})';

/**
 * The literal values of the type aliases that the `data-*` attributes widen with `(string & {})`,
 * keyed by how React Component Meta prints the alias, e.g. `Size | (string & {})`.
 * Read with TypeScript so the options follow the installed theme.
 */
const aliasValues = R.memoizeWith(String, (): Map<string, string[]> => {
  const fileName = path.resolve('udir-docgen-aliases.ts');
  const source = `import type { Color, SeverityColors, Size } from '@digdir/designsystemet-types';
export type Aliases = {
  Size: Size;
  'keyof ColorDefinitions': Color;
  'keyof SeverityColorDefinitions': SeverityColors;
};`;
  const options: ts.CompilerOptions = {
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    noEmit: true,
    skipLibCheck: true,
    strict: true,
    types: ['@udir-design/theme'],
  };
  const host = ts.createCompilerHost(options);
  const getSourceFile = host.getSourceFile.bind(host);
  host.getSourceFile = (name, ...rest) =>
    name === fileName
      ? ts.createSourceFile(name, source, ts.ScriptTarget.Latest)
      : getSourceFile(name, ...rest);
  const program = ts.createProgram([fileName], options, host);
  const checker = program.getTypeChecker();
  const sourceFile = program.getSourceFile(fileName);
  const moduleSymbol = sourceFile && checker.getSymbolAtLocation(sourceFile);
  const aliases = moduleSymbol
    ? checker.getExportsOfModule(moduleSymbol).find((s) => s.name === 'Aliases')
    : undefined;
  if (!aliases) {
    throw new Error('Could not read the Size and Color types for docgen');
  }
  return new Map(
    checker
      .getPropertiesOfType(checker.getDeclaredTypeOfSymbol(aliases))
      .map((property) => {
        const type = checker.getTypeOfSymbol(property);
        const members = type.isUnion() ? type.types : [type];
        return [
          property.name,
          members.flatMap((m) => (m.isStringLiteral() ? [m.value] : [])),
        ];
      }),
  );
});

/** `Size | (string & {})` and the like as enum options, so Controls offers the known values. */
function aliasOptions(typeValue: string): string[] | undefined {
  const members = typeValue.split(' | ');
  if (!members.includes(ANY_STRING)) return undefined;
  const known = members.filter((m) => m !== ANY_STRING);
  const values = known.map((m) => aliasValues().get(m) ?? []);
  return known.length > 0 && values.every((v) => v.length > 0)
    ? values.flat()
    : undefined;
}

function normalizeArgType(argType: StrictInputType): StrictInputType {
  const type = argType.type;
  if (!type || (type.name !== 'other' && type.name !== 'function')) {
    return argType;
  }
  // Optional props get `| undefined` from React Component Meta, which only repeats "optional".
  const stripUndefined = (text: string) =>
    type.required ? text : text.replace(/ \| undefined$/, '');
  const withSummary: StrictInputType = {
    ...argType,
    table: {
      ...argType.table,
      type: argType.table?.type && {
        ...argType.table.type,
        summary:
          argType.table.type.summary &&
          stripUndefined(argType.table.type.summary),
      },
    },
  };
  // Function props get no control, so only their summary needs cleaning.
  if (type.name !== 'other') return withSummary;
  const value = stripUndefined(type.value);
  // `string | undefined` and the like are "other" types; without `undefined` they are scalars
  // again, which Controls gives a text, number or boolean control.
  if (value === 'string' || value === 'number' || value === 'boolean') {
    return { ...withSummary, type: { required: type.required, name: value } };
  }
  const cleaned: StrictInputType = { ...withSummary, type: { ...type, value } };
  const options = aliasOptions(value);
  if (options) {
    return { ...cleaned, type: { ...type, name: 'enum', value: options } };
  }
  // A ReactNode or `string | number` prop gets an object control by default, and its `{}`
  // starting value can crash a story.
  if (value === 'ReactNode' || value === 'string | number') {
    return { ...cleaned, control: { type: 'text' } };
  }
  // `boolean | "true" | "false"`
  if (value === 'Booleanish') {
    return { ...cleaned, control: { type: 'boolean' } };
  }
  if (value.includes('EventHandler') || value.includes(' => ')) {
    return { ...cleaned, control: { disable: true } };
  }
  return cleaned;
}

/** A prop declared `never`, such as Badge's `children`, can't be set, so it gets no row. */
const isUnsettable = (argType: StrictInputType) =>
  argType.type?.name === 'other' && argType.type.value === 'undefined';

const normalizeArgTypes = (argTypes: ArgTypes | undefined) =>
  argTypes &&
  R.map(
    normalizeArgType,
    R.reject(
      isUnsettable,
      R.omit([...GLOBAL_HTML_ATTRIBUTES, ...ALIASES], argTypes),
    ),
  );

/** The name React Component Meta gives the component itself, e.g. `Details` for `FakeDetails`. */
const componentName = (meta: unknown) =>
  typeof meta === 'object' &&
  meta !== null &&
  'displayName' in meta &&
  typeof meta.displayName === 'string'
    ? meta.displayName
    : undefined;

/**
 * The label of the main `<Controls>` tab. Storybook labels it with the source text of
 * `meta.component`, such as `FakeDetails` or `ChipButton as FunctionComponent<…>`. Storybook 10
 * showed the component's own name. A subcomponent-style name such as `ChipButton` is written like
 * the subcomponent tabs, `Chip.Button`, when those all start with `Chip.`.
 */
function mainTabName(payload: DocgenPayload): string {
  const name = componentName(payload.reactComponentMeta);
  if (!name) return payload.name;
  const prefixes = R.uniq(
    Object.keys(payload.subcomponents ?? {}).map((key) => key.split('.')[0]),
  );
  const prefix = prefixes.length === 1 ? prefixes[0] : undefined;
  const rest =
    prefix && name.startsWith(prefix) ? name.slice(prefix.length) : '';
  return /^[A-Z]/.test(rest) ? `${prefix}.${rest}` : name;
}

/**
 * Docgen middleware that applies our project's conventions to the props tables, which the
 * builder docgen did through `reactDocgenTypescriptOptions` and an `argTypesEnhancer`.
 */
export const createDocgenProvider =
  (): DocgenMiddleware => (next) => async (input) => {
    const payload = await next(input);
    return (
      payload && {
        ...payload,
        name: mainTabName(payload),
        argTypes: normalizeArgTypes(payload.argTypes),
        subcomponents:
          payload.subcomponents &&
          R.map(
            (subcomponent) => ({
              ...subcomponent,
              argTypes: normalizeArgTypes(subcomponent.argTypes),
            }),
            payload.subcomponents,
          ),
      }
    );
  };
