import { readFileSync } from 'node:fs';
import path from 'node:path';
import * as R from 'ramda';
import type {
  StoryDocsPayload,
  StoryDocsProvider,
} from 'storybook/internal/types';
import ts from 'typescript';

/** The folder of `@udir-design/react`, which `src/…` imports in story files are relative to. */
const packageDir = path.resolve(import.meta.dirname, '../..');

/** How an app imports one name: from which module, under which name, and whether as a type. */
type ImportRef = {
  module: string;
  importedName: string;
  localName: string;
  typeOnly: boolean;
  kind: 'named' | 'default' | 'namespace';
};

/** What a story file imports, by the name its code uses. */
type FileImports = Map<string, ImportRef | { storyOnly: string }>;

/**
 * Adds to each story snippet the imports that story's own code uses, instead of the imports of the
 * whole story file that Storybook prepends to every snippet. Names from `@udir-design/react` are
 * imported from the entry point an app imports them from (`@udir-design/react`, `/beta`, `/alpha`
 * or one of the `utilities` entry points), not from the package root.
 */
export function withStoryImports(
  next: StoryDocsProvider | undefined,
): StoryDocsProvider | undefined {
  return (
    next && {
      ...next,
      extract: async (input) => {
        const payload = await next.extract(input);
        if (!payload) return payload;
        const storyFile = path.resolve(input.entry.importPath);
        return addImports(payload, storyFile, readFileImports(storyFile));
      },
    }
  );
}

type StoryDoc = StoryDocsPayload['stories'][string];

/**
 * Leaves out the args that are action spies, such as `onClick: fn()`. They only exist for
 * Storybook's Actions panel, and `onClick={fn()}` would only puzzle a reader.
 */
function withoutSpyArgs(story: StoryDoc): StoryDoc {
  if (!story.template) return story;
  const template = story.template.map((segment) =>
    typeof segment !== 'string' &&
    segment.arg !== undefined &&
    segment.text.trim() === `${segment.arg}={fn()}`
      ? { ...segment, text: '' }
      : segment,
  );
  return {
    ...story,
    template,
    snippet: template
      .map((segment) => (typeof segment === 'string' ? segment : segment.text))
      .join(''),
  };
}

function addImports(
  payload: StoryDocsPayload,
  storyFile: string,
  fileImports: FileImports,
): StoryDocsPayload {
  const { import: _fileImport, ...rest } = payload;
  return {
    ...rest,
    stories: R.map((original) => {
      const story = withoutSpyArgs(original);
      if (story.snippet === undefined) return story;
      const used = usedIdentifiers(story.snippet);
      const refs = used.flatMap((name) => {
        const ref = fileImports.get(name);
        return ref && 'module' in ref ? [ref] : [];
      });
      const storyOnly = used.filter((name) => {
        const ref = fileImports.get(name);
        return ref !== undefined && 'storyOnly' in ref;
      });
      if (storyOnly.length > 0) {
        // Surfaces in the build log, so a story that shows Storybook-only code gets fixed.
        console.warn(
          `[storyDocsImports] ${story.id} (${path.relative(packageDir, storyFile)}): the snippet uses ${storyOnly.join(', ')}, which an app can't import`,
        );
      }
      const block = formatImports(refs);
      if (!block) return story;
      const prefix = `${block}\n\n`;
      return {
        ...story,
        snippet: prefix + story.snippet,
        ...(story.template && { template: [prefix, ...story.template] }),
      };
    }, payload.stories),
  };
}

/** The imports of a story file, with each module rewritten to what an app would import. */
function readFileImports(storyFile: string): FileImports {
  const source = ts.createSourceFile(
    storyFile,
    readFileSync(storyFile, 'utf8'),
    ts.ScriptTarget.Latest,
    false,
    ts.ScriptKind.TSX,
  );
  const entries = source.statements
    .filter(ts.isImportDeclaration)
    .flatMap((declaration) => {
      const clause = declaration.importClause;
      if (!clause || !ts.isStringLiteral(declaration.moduleSpecifier)) {
        return [];
      }
      const specifier = declaration.moduleSpecifier.text;
      const clauseTypeOnly = clause.phaseModifier === ts.SyntaxKind.TypeKeyword;
      const bindings = [
        ...(clause.name
          ? [
              {
                importedName: 'default',
                localName: clause.name.text,
                typeOnly: clauseTypeOnly,
                kind: 'default' as const,
              },
            ]
          : []),
        ...(clause.namedBindings && ts.isNamespaceImport(clause.namedBindings)
          ? [
              {
                importedName: '*',
                localName: clause.namedBindings.name.text,
                typeOnly: clauseTypeOnly,
                kind: 'namespace' as const,
              },
            ]
          : []),
        ...(clause.namedBindings && ts.isNamedImports(clause.namedBindings)
          ? clause.namedBindings.elements.map((element) => ({
              importedName: (element.propertyName ?? element.name).text,
              localName: element.name.text,
              typeOnly: clauseTypeOnly || element.isTypeOnly,
              kind: 'named' as const,
            }))
          : []),
      ];
      return bindings.map(
        (binding) =>
          [
            binding.localName,
            resolveImport(storyFile, specifier, binding),
          ] as const,
      );
    });
  return new Map(entries);
}

function resolveImport(
  storyFile: string,
  specifier: string,
  binding: Omit<ImportRef, 'module'>,
): ImportRef | { storyOnly: string } {
  if (
    specifier === 'storybook' ||
    specifier.startsWith('storybook/') ||
    specifier.startsWith('@storybook/') ||
    specifier.startsWith('.storybook/')
  ) {
    return { storyOnly: specifier };
  }
  const local = specifier.startsWith('src/')
    ? path.resolve(packageDir, specifier)
    : specifier.startsWith('.')
      ? path.resolve(path.dirname(storyFile), specifier)
      : undefined;
  // A package an app depends on itself, such as `react` or `@udir-design/icons`
  if (!local) return { module: specifier, ...binding };
  const entryPoint =
    binding.kind === 'named'
      ? packageEntryPoints().get(binding.importedName)
      : undefined;
  return entryPoint
    ? { module: entryPoint, ...binding }
    : { storyOnly: path.relative(packageDir, local) };
}

/**
 * The entry point an app imports each exported name from, such as `Button` from
 * `@udir-design/react` and `useFileUpload` from `@udir-design/react/alpha`. The entry points
 * include each other (`/alpha` exports everything in `/beta`), so a name belongs to the smallest
 * one that exports it.
 */
const packageEntryPoints = R.memoizeWith(String, (): Map<string, string> => {
  const packageJson = JSON.parse(
    readFileSync(path.join(packageDir, 'package.json'), 'utf8'),
  ) as { name: string; exports: Record<string, unknown> };
  const entryFiles = Object.entries(packageJson.exports).flatMap(
    ([subpath, conditions]) => {
      const types = R.path<unknown>(['import', 'types'], conditions);
      return typeof types === 'string'
        ? [
            {
              module: path.posix.join(packageJson.name, subpath),
              file: path.join(
                packageDir,
                types.replace(/^\.\/dist\//, 'src/').replace(/\.d\.ts$/, '.ts'),
              ),
            },
          ]
        : [];
    },
  );
  const program = ts.createProgram(
    entryFiles.map(({ file }) => file),
    {
      allowJs: false,
      jsx: ts.JsxEmit.ReactJSX,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      noEmit: true,
      skipLibCheck: true,
      target: ts.ScriptTarget.ES2022,
    },
  );
  const checker = program.getTypeChecker();
  const exportsByEntry = entryFiles.map(({ module, file }) => {
    const sourceFile = program.getSourceFile(file);
    const symbol = sourceFile && checker.getSymbolAtLocation(sourceFile);
    if (!symbol) {
      throw new Error(`Could not read the exports of ${file} for ${module}`);
    }
    return {
      module,
      names: checker.getExportsOfModule(symbol).map((s) => s.getName()),
    };
  });
  const smallestFirst = R.sortBy(({ names }) => names.length, exportsByEntry);
  return new Map(
    smallestFirst
      .toReversed()
      .flatMap(({ module, names }) => names.map((name) => [name, module])),
  );
});

/**
 * The names a snippet refers to, leaving out property names, attribute names and the names it
 * declares itself.
 */
function usedIdentifiers(snippet: string): string[] {
  const source = ts.createSourceFile(
    'snippet.tsx',
    snippet,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const names = new Set<string>();
  const visit = (node: ts.Node) => {
    if (ts.isIdentifier(node) && isReference(node)) names.add(node.text);
    ts.forEachChild(node, visit);
  };
  visit(source);
  return [...names];
}

function isReference(node: ts.Identifier): boolean {
  const { parent } = node;
  return !(
    (ts.isPropertyAccessExpression(parent) && parent.name === node) ||
    (ts.isQualifiedName(parent) && parent.right === node) ||
    (ts.isPropertyAssignment(parent) && parent.name === node) ||
    (ts.isJsxAttribute(parent) && parent.name === node) ||
    (ts.isBindingElement(parent) && parent.propertyName === node) ||
    (ts.isPropertySignature(parent) && parent.name === node) ||
    (ts.isMethodDeclaration(parent) && parent.name === node)
  );
}

/**
 * Import statements as Prettier prints them: React first, other packages next and
 * `@udir-design/react` last, with names sorted as in Storybook's own import blocks.
 */
function formatImports(refs: ImportRef[]): string {
  const byModule = R.groupBy(
    (ref: ImportRef) => ref.module,
    R.uniqBy((ref: ImportRef) => ref.localName, refs),
  );
  const moduleOrder = (module: string) =>
    module === 'react' ? 0 : module.startsWith('@udir-design/react') ? 2 : 1;
  const modules = R.sortWith(
    [R.ascend(moduleOrder), R.ascend((module: string) => module)],
    Object.keys(byModule),
  );
  return modules
    .flatMap((module) => {
      const moduleRefs = byModule[module] ?? [];
      const defaults = moduleRefs
        .filter((ref) => ref.kind === 'default')
        .map(
          (ref) =>
            `import ${ref.typeOnly ? 'type ' : ''}${ref.localName} from '${module}';`,
        );
      const namespaces = moduleRefs
        .filter((ref) => ref.kind === 'namespace')
        .map((ref) => `import * as ${ref.localName} from '${module}';`);
      const named = moduleRefs.filter((ref) => ref.kind === 'named');
      return [
        ...defaults,
        ...namespaces,
        ...(named.length > 0 ? [namedImport(module, named)] : []),
      ];
    })
    .join('\n');
}

function namedImport(module: string, refs: ImportRef[]): string {
  const allTypes = refs.every((ref) => ref.typeOnly);
  const specifiers = R.sortBy((ref) => ref.localName.toLowerCase(), refs).map(
    (ref) =>
      `${ref.typeOnly && !allTypes ? 'type ' : ''}${ref.importedName === ref.localName ? ref.localName : `${ref.importedName} as ${ref.localName}`}`,
  );
  const keyword = allTypes ? 'import type' : 'import';
  const oneLine = `${keyword} { ${specifiers.join(', ')} } from '${module}';`;
  return oneLine.length <= 80
    ? oneLine
    : `${keyword} {\n${specifiers.map((s) => `  ${s},`).join('\n')}\n} from '${module}';`;
}
