import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import * as R from 'ramda';
import ts from 'typescript';

/** The folder of `@udir-design/react`, which `src/…` imports in story files are relative to. */
export const packageDir = path.resolve(import.meta.dirname, '../..');

/** How an app imports one name: from which module, under which name, and whether as a type. */
export type ImportRef = {
  module: string;
  importedName: string;
  localName: string;
  typeOnly: boolean;
  kind: 'named' | 'default' | 'namespace';
};

/** A file of code that a story's example uses, shown in its own tab next to the story's code. */
export type SupportFile = {
  name: string;
  code: string;
  language: 'tsx' | 'css' | 'json';
};

/** What a story's example needs besides the components and packages it imports. */
export type StorySupport = {
  /** Imports of `files`, as the story's code writes them */
  imports: ImportRef[];
  /** Declarations from the story file itself, for the story's code, in source order */
  declarations: { names: string[]; code: string }[];
  /** The local names `imports` and `declarations` give the story's code */
  names: string[];
  files: SupportFile[];
};

/** The most lines of a declaration from the story file that a story's code shows. */
const MAX_DECLARATION_LINES = 300;

/** A name an import gives the code of a module, and where it comes from. */
export type LocalImport = Omit<ImportRef, 'module'> & { specifier: string };

/** A parsed module: its top-level declarations and imports, by the names they declare. */
export type ModuleInfo = {
  file: string;
  source: ts.SourceFile;
  declarations: Map<string, ts.Statement>;
  imports: Map<string, LocalImport>;
};

/**
 * The code each story's example uses besides the components and packages it imports, keyed by the
 * story's export name: values the story file declares, such as `DATA_PLACES`, and the local modules
 * it imports them from, such as `./schools` or a CSS module. The story-docs provider adds the
 * imports and declarations to the snippet, and `storySupportFilesPlugin` gives the files to the
 * docs pages, so both read the same analysis.
 */
export function analyzeStoryFile(
  storyFile: string,
  code = readFileSync(storyFile, 'utf8'),
): Map<string, StorySupport> {
  const story = parseModule(storyFile, code);
  const metaRoots = metaNodes(story);
  const storyExports = exportedStories(story);
  const excluded = new Set(['meta', ...storyExports.keys()]);
  return new Map(
    [...storyExports].map(([exportName, init]) => {
      const roots = [...metaRoots, ...storyNodes(story, init, storyExports)];
      return [exportName, supportFor(story, roots, excluded)];
    }),
  );
}

function supportFor(
  story: ModuleInfo,
  roots: ts.Node[],
  excluded: Set<string>,
): StorySupport {
  const { statements: used, externals } = closure(story, roots, excluded);
  // A declaration this long, such as an illustration, is more than an example can show
  const statements = used.filter(
    (statement) =>
      statement.getText(story.source).split('\n').length <=
      MAX_DECLARATION_LINES,
  );
  const declarations = sourceOrder(statements).map((statement) => ({
    names: declaredNames(statement),
    code: withoutSpy(story, statement).replace(/^export /, ''),
  }));
  const { supports, assets } = splitImports(story.file, externals);
  return {
    imports: [
      ...supports.flatMap(({ refs, support }) => importsOf(refs, support.name)),
      ...assets,
    ],
    declarations,
    names: [
      ...supports.flatMap(({ refs }) => refs.map((ref) => ref.localName)),
      ...assets.map((ref) => ref.localName),
      ...statements.flatMap((statement) => declaredNames(statement)),
    ],
    files: R.uniqBy(
      (file) => file.name,
      supports.flatMap(({ support, nested }) => [support, ...nested]),
    ),
  };
}

/**
 * Sorts the imports a module's code uses into names an app imports from a package (including
 * this one), and local modules, which become files of their own.
 */
function splitImports(fromFile: string, externals: LocalImport[]) {
  const byFile = R.groupBy(
    ({ file }) => file,
    externals.flatMap((ref) => {
      const file = isLocalModule(ref.specifier)
        ? resolveModule(fromFile, ref.specifier)
        : undefined;
      return file && isSupportable(file) && !exportedFromPackage(file, ref)
        ? [{ ref, file }]
        : [];
    }),
  );
  // Other files, such as a PDF, are imported as the bundler hands them over, without a tab
  const assets: ImportRef[] = externals.flatMap((ref) => {
    const file = isLocalModule(ref.specifier)
      ? resolveModule(fromFile, ref.specifier)
      : undefined;
    return file && !isCode(file)
      ? [{ ...R.omit(['specifier'], ref), module: `./${path.basename(file)}` }]
      : [];
  });
  const supports = Object.entries(byFile).map(([file, entries = []]) => {
    const refs = entries.map(({ ref }) => ref);
    const { nested, ...support } = supportFile(file, refs);
    return { refs, support, nested };
  });
  const local = new Set([
    ...supports.flatMap(({ refs }) => refs.map((ref) => ref.localName)),
    ...assets.map((ref) => ref.localName),
  ]);
  const packageRefs: ImportRef[] = externals
    .filter((ref) => !local.has(ref.localName))
    .map((ref) => {
      const entryPoint = isLocalModule(ref.specifier)
        ? packageEntryPoints().get(ref.importedName)
        : ref.specifier;
      return {
        ...R.omit(['specifier'], ref),
        module: entryPoint ?? ref.specifier,
      };
    });
  return { supports, packageRefs, assets };
}

const importsOf = (refs: LocalImport[], fileName: string): ImportRef[] =>
  refs.map((ref) => ({
    ...R.omit(['specifier'], ref),
    module: importPath(fileName),
  }));

/**
 * The file shown for a local module: a CSS module whole, or the declarations of a TypeScript
 * module that the imported names need, with the imports those declarations use.
 */
function supportFile(
  file: string,
  refs: LocalImport[],
): SupportFile & { nested: SupportFile[] } {
  const name = supportFileName(file);
  if (file.endsWith('.json')) {
    return {
      name,
      code: readFileSync(file, 'utf8'),
      language: 'json',
      nested: [],
    };
  }
  if (file.endsWith('.css')) {
    return {
      name,
      code: readFileSync(file, 'utf8'),
      language: 'css',
      nested: [],
    };
  }
  const module = parseModule(file);
  const roots = refs.map((ref) => {
    const statement =
      ref.kind === 'default'
        ? module.source.statements.find(isDefaultExport)
        : module.declarations.get(ref.importedName);
    if (!statement) {
      throw new Error(
        `Could not find \`${ref.importedName}\` in ${path.relative(packageDir, file)}`,
      );
    }
    return statement;
  });
  const { statements, externals } = closure(module, roots, new Set());
  const all = sourceOrder([...new Set([...roots, ...statements])]);
  const { supports, packageRefs, assets } = splitImports(file, externals);
  const importBlock = formatImports([
    ...packageRefs,
    ...assets,
    ...supports.flatMap(({ refs: nestedRefs, support }) =>
      importsOf(nestedRefs, support.name),
    ),
  ]);
  const body = all
    .map((statement) => statement.getText(module.source))
    .join('\n\n');
  return {
    name,
    code: importBlock ? `${importBlock}\n\n${body}\n` : `${body}\n`,
    language: 'tsx',
    nested: supports.flatMap(({ support, nested }) => [support, ...nested]),
  };
}

/**
 * The top-level declarations that `roots` use, directly or through each other, and the imports
 * they use. Names in `excluded`, such as the stories themselves, are left out.
 */
function closure(module: ModuleInfo, roots: ts.Node[], excluded: Set<string>) {
  const statements = new Set<ts.Statement>();
  const externals = new Map<string, LocalImport>();
  const visit = (node: ts.Node) => {
    for (const name of referencedNames(node)) {
      if (excluded.has(name) || externals.has(name)) continue;
      const statement = module.declarations.get(name);
      if (statement && !roots.includes(statement)) {
        if (statements.has(statement)) continue;
        statements.add(statement);
        visit(statement);
        continue;
      }
      const ref = module.imports.get(name);
      if (ref) externals.set(name, ref);
    }
  };
  roots.forEach(visit);
  return { statements: [...statements], externals: [...externals.values()] };
}

export function parseModule(
  file: string,
  code = readFileSync(file, 'utf8'),
): ModuleInfo {
  const source = ts.createSourceFile(
    file,
    code,
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const declarations = new Map(
    source.statements.flatMap((statement) =>
      declaredNames(statement).map((name) => [name, statement] as const),
    ),
  );
  const imports = new Map(
    source.statements.filter(ts.isImportDeclaration).flatMap((declaration) => {
      const clause = declaration.importClause;
      if (!clause || !ts.isStringLiteral(declaration.moduleSpecifier))
        return [];
      const specifier = declaration.moduleSpecifier.text;
      const clauseTypeOnly = clause.phaseModifier === ts.SyntaxKind.TypeKeyword;
      const bindings: LocalImport[] = [
        ...(clause.name
          ? [
              {
                specifier,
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
                specifier,
                importedName: '*',
                localName: clause.namedBindings.name.text,
                typeOnly: clauseTypeOnly,
                kind: 'namespace' as const,
              },
            ]
          : []),
        ...(clause.namedBindings && ts.isNamedImports(clause.namedBindings)
          ? clause.namedBindings.elements.map((element) => ({
              specifier,
              importedName: (element.propertyName ?? element.name).text,
              localName: element.name.text,
              typeOnly: clauseTypeOnly || element.isTypeOnly,
              kind: 'named' as const,
            }))
          : []),
      ];
      return bindings.map((binding) => [binding.localName, binding] as const);
    }),
  );
  return { file, source, declarations, imports };
}

/** The names a top-level statement declares. */
function declaredNames(statement: ts.Statement): string[] {
  if (ts.isVariableStatement(statement)) {
    return statement.declarationList.declarations.flatMap((declaration) =>
      ts.isIdentifier(declaration.name) ? [declaration.name.text] : [],
    );
  }
  if (
    (ts.isFunctionDeclaration(statement) ||
      ts.isClassDeclaration(statement) ||
      ts.isTypeAliasDeclaration(statement) ||
      ts.isInterfaceDeclaration(statement) ||
      ts.isEnumDeclaration(statement)) &&
    statement.name
  ) {
    return [statement.name.text];
  }
  return [];
}

const isDefaultExport = (statement: ts.Statement) =>
  ts.isExportAssignment(statement) ||
  (ts.canHaveModifiers(statement) &&
    (ts.getModifiers(statement) ?? []).some(
      (modifier) => modifier.kind === ts.SyntaxKind.DefaultKeyword,
    ));

/** The stories a story file exports, by export name, with their initializers. */
function exportedStories(module: ModuleInfo): Map<string, ts.Expression> {
  return new Map(
    module.source.statements.flatMap((statement) => {
      if (
        !ts.isVariableStatement(statement) ||
        !(ts.getModifiers(statement) ?? []).some(
          (modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
        )
      ) {
        return [];
      }
      return statement.declarationList.declarations.flatMap((declaration) =>
        ts.isIdentifier(declaration.name) &&
        declaration.initializer &&
        isStoryExpression(declaration.initializer)
          ? [[declaration.name.text, declaration.initializer] as const]
          : [],
      );
    }),
  );
}

/** `meta.story(…)` or `Story.extend(…)` */
const isStoryExpression = (node: ts.Expression) =>
  ts.isCallExpression(node) &&
  ts.isPropertyAccessExpression(node.expression) &&
  ['story', 'extend'].includes(node.expression.name.text);

/** The `args` and `render` of `preview.meta({ … })`, which every story's example uses. */
function metaNodes(module: ModuleInfo): ts.Node[] {
  const meta = module.declarations.get('meta');
  const init =
    meta && ts.isVariableStatement(meta)
      ? meta.declarationList.declarations[0]?.initializer
      : undefined;
  const config =
    init && ts.isCallExpression(init) ? init.arguments[0] : undefined;
  return config ? configNodes(module, config, new Map()) : [];
}

/** The `args` and `render` of a story, following `.extend()` to the story it extends. */
function storyNodes(
  module: ModuleInfo,
  init: ts.Expression,
  stories: Map<string, ts.Expression>,
): ts.Node[] {
  if (
    !ts.isCallExpression(init) ||
    !ts.isPropertyAccessExpression(init.expression)
  ) {
    return [];
  }
  const config = init.arguments[0];
  const own = config ? configNodes(module, config, stories) : [];
  const base = init.expression.expression;
  const inherited =
    init.expression.name.text === 'extend' && ts.isIdentifier(base)
      ? storyNodes(module, stories.get(base.text) ?? base, stories)
      : [];
  return [...own, ...inherited];
}

/**
 * The `args` and `render` of a story or meta object, including objects it spreads in. A `render`
 * that names a top-level function counts as that function.
 */
function configNodes(
  module: ModuleInfo,
  config: ts.Expression,
  stories: Map<string, ts.Expression>,
): ts.Node[] {
  const object = resolveObject(module, config);
  if (!object) return [];
  return object.properties.flatMap((property) => {
    if (ts.isSpreadAssignment(property)) {
      // `...Preview.input` spreads another story's annotations
      const spread = property.expression;
      const story =
        ts.isPropertyAccessExpression(spread) &&
        spread.name.text === 'input' &&
        ts.isIdentifier(spread.expression)
          ? stories.get(spread.expression.text)
          : undefined;
      return story
        ? storyNodes(module, story, stories)
        : configNodes(module, spread, stories);
    }
    const name =
      property.name && ts.isIdentifier(property.name)
        ? property.name.text
        : undefined;
    if (name !== 'args' && name !== 'render') return [];
    if (ts.isMethodDeclaration(property)) return [property];
    if (!ts.isPropertyAssignment(property)) return [];
    const value = property.initializer;
    if (name === 'render' && ts.isIdentifier(value)) {
      const target = module.declarations.get(value.text);
      return target ? [target] : [];
    }
    return [value];
  });
}

function resolveObject(
  module: ModuleInfo,
  node: ts.Expression,
): ts.ObjectLiteralExpression | undefined {
  const unwrapped =
    ts.isAsExpression(node) || ts.isSatisfiesExpression(node)
      ? node.expression
      : node;
  if (ts.isObjectLiteralExpression(unwrapped)) return unwrapped;
  if (!ts.isIdentifier(unwrapped)) return undefined;
  const statement = module.declarations.get(unwrapped.text);
  const init =
    statement && ts.isVariableStatement(statement)
      ? statement.declarationList.declarations[0]?.initializer
      : undefined;
  return init ? resolveObject(module, init) : undefined;
}

/** The names a node refers to, leaving out property names, attribute names and the like. */
export function referencedNames(node: ts.Node): string[] {
  const names = new Set<string>();
  const visit = (child: ts.Node) => {
    if (ts.isIdentifier(child) && isReference(child)) names.add(child.text);
    ts.forEachChild(child, visit);
  };
  visit(node);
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
    (ts.isMethodDeclaration(parent) && parent.name === node) ||
    (ts.isVariableDeclaration(parent) && parent.name === node) ||
    (ts.isFunctionDeclaration(parent) && parent.name === node) ||
    (ts.isTypeAliasDeclaration(parent) && parent.name === node) ||
    (ts.isInterfaceDeclaration(parent) && parent.name === node) ||
    (ts.isFunctionExpression(parent) && parent.name === node) ||
    (ts.isClassDeclaration(parent) && parent.name === node) ||
    (ts.isClassExpression(parent) && parent.name === node) ||
    (ts.isParameter(parent) && parent.name === node)
  );
}

const sourceOrder = (statements: ts.Statement[]) =>
  R.sortBy((statement) => statement.pos, statements);

/** A module in this repo rather than a package, apart from Storybook's own. */
export const isLocalModule = (specifier: string) =>
  specifier.startsWith('.') || specifier.startsWith('src/');

export function resolveModule(
  fromFile: string,
  specifier: string,
): string | undefined {
  // Vite's query suffixes, such as `?no-inline`, are not part of the file name
  const [modulePath = specifier] = specifier.split('?');
  const base =
    modulePath.startsWith('src/') || modulePath.startsWith('.storybook/')
      ? path.resolve(packageDir, modulePath)
      : path.resolve(path.dirname(fromFile), modulePath);
  return [
    base,
    `${base}.ts`,
    `${base}.tsx`,
    path.join(base, 'index.ts'),
    path.join(base, 'index.tsx'),
  ].find((candidate) =>
    statSync(candidate, { throwIfNoEntry: false })?.isFile(),
  );
}

/** Whether a local module is code that a tab can show, rather than an asset such as a PDF */
const isCode = (file: string) => /\.(tsx?|css|json)$/.test(file);

/**
 * Whether a local module becomes a tab: code in `src` or `.storybook`, but not another story file
 * or a whole demo app in `demo-pages`, which would be more than an example needs.
 */
const isSupportable = (file: string) =>
  isCode(file) &&
  !/\.stories\.tsx?$/.test(file) &&
  [path.join(packageDir, 'src'), path.join(packageDir, '.storybook')].some(
    (dir) => file.startsWith(dir + path.sep),
  );

/**
 * A declaration's code, with an action spy such as `const onSubmit = fn((event) => …)` written as
 * the function it wraps. The spy only exists so the story's `play` function can check the calls.
 */
function withoutSpy(module: ModuleInfo, statement: ts.Statement): string {
  const text = statement.getText(module.source);
  if (!ts.isVariableStatement(statement)) return text;
  const { declarations, flags } = statement.declarationList;
  const [declaration] = declarations;
  const init = declaration?.initializer;
  const wrapped =
    init && ts.isCallExpression(init) ? init.arguments[0] : undefined;
  if (
    declarations.length !== 1 ||
    !declaration ||
    !init ||
    !ts.isCallExpression(init) ||
    !ts.isIdentifier(init.expression) ||
    module.imports.get(init.expression.text)?.specifier !== 'storybook/test' ||
    !wrapped
  ) {
    return text;
  }
  const keyword = flags & ts.NodeFlags.Const ? 'const' : 'let';
  // `fn<Handler>(…)` types the function through its type argument, so keep it as an annotation:
  // without it, the function's parameters would have no type
  const type = declaration.type ?? init.typeArguments?.[0];
  const annotation = type ? `: ${type.getText(module.source)}` : '';
  return `${keyword} ${declaration.name.getText(module.source)}${annotation} = ${wrapped.getText(module.source)};`;
}

/** Whether an app imports a name from `@udir-design/react` instead of getting it as a file. */
function exportedFromPackage(file: string, ref: LocalImport) {
  return (
    file.startsWith(path.join(packageDir, 'src')) &&
    ref.kind === 'named' &&
    packageEntryPoints().has(ref.importedName)
  );
}

/** The tab name of a local module, such as `schools.ts` or `data.ts` for `.storybook/data/index.ts` */
function supportFileName(file: string) {
  const base = path.basename(file);
  return /^index\.tsx?$/.test(base)
    ? `${path.basename(path.dirname(file))}${path.extname(base)}`
    : base;
}

const importPath = (fileName: string) =>
  `./${/\.tsx?$/.test(fileName) ? fileName.replace(/\.tsx?$/, '') : fileName}`;

/**
 * The entry point an app imports each exported name from, such as `Button` from
 * `@udir-design/react` and `useFileUpload` from `@udir-design/react/alpha`. The entry points
 * include each other (`/alpha` exports everything in `/beta`), so a name belongs to the smallest
 * one that exports it.
 */
export const packageEntryPoints = R.memoizeWith(
  String,
  (): Map<string, string> => {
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
                  types
                    .replace(/^\.\/dist\//, 'src/')
                    .replace(/\.d\.ts$/, '.ts'),
                ),
              },
            ]
          : [];
      },
    );
    const program = ts.createProgram(
      entryFiles.map(({ file }) => file),
      {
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
  },
);

/**
 * Import statements as Prettier prints them: React first, other packages next,
 * `@udir-design/react` after them and local files last, with names sorted as in Storybook's own
 * import blocks.
 */
export function formatImports(refs: ImportRef[]): string {
  const byModule = R.groupBy(
    (ref: ImportRef) => ref.module,
    R.uniqBy((ref: ImportRef) => ref.localName, refs),
  );
  const moduleOrder = (module: string) =>
    module === 'react'
      ? 0
      : module.startsWith('.')
        ? 3
        : module.startsWith('@udir-design/react')
          ? 2
          : 1;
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
