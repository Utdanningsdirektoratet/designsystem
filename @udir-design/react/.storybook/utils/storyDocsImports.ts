import path from 'node:path';
import * as R from 'ramda';
import { storyNameFromExport, toId } from 'storybook/internal/csf';
import type {
  StoryDocsPayload,
  StoryDocsProvider,
} from 'storybook/internal/types';
import ts from 'typescript';
import {
  type ImportRef,
  type LocalImport,
  type StorySupport,
  analyzeStoryFile,
  formatImports,
  isLocalModule,
  packageDir,
  packageEntryPoints,
  parseModule,
  referencedNames,
  resolveModule,
} from './storySupportCode.js';

type StoryDoc = StoryDocsPayload['stories'][string];

const noSupport: StorySupport = {
  imports: [],
  declarations: [],
  names: [],
  files: [],
};

/**
 * Starts each story snippet with what that story's own code needs, instead of the imports of the
 * whole story file that Storybook prepends to every snippet: imports of components and packages,
 * with names from `@udir-design/react` imported from the entry point an app imports them from
 * (`@udir-design/react`, `/beta`, `/alpha` or one of the `utilities` entry points), imports of
 * the local files that `storySupportFilesPlugin` shows in tabs, and the values the story file
 * declares itself, such as `DATA_PLACES`.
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
        const support = analyzeStoryFile(storyFile);
        const supportById = new Map(
          [...support].map(([exportName, storySupport]) => [
            toId(input.entry.title, storyNameFromExport(exportName)),
            storySupport,
          ]),
        );
        return addImports(payload, storyFile, supportById);
      },
    }
  );
}

function addImports(
  payload: StoryDocsPayload,
  storyFile: string,
  supportById: Map<string, StorySupport>,
): StoryDocsPayload {
  const { import: _fileImport, ...rest } = payload;
  const story = parseModule(storyFile);
  return {
    ...rest,
    stories: R.map((original) => {
      const doc = withoutSpyArgs(original);
      if (doc.snippet === undefined) return doc;
      const support = supportById.get(doc.id) ?? noSupport;
      const declarations = usedDeclarations(support, doc.snippet);
      const used = usedIdentifiers(`${declarations}\n${doc.snippet}`);
      const packageRefs = used.flatMap((name) => {
        const ref = story.imports.get(name);
        if (!ref || support.names.includes(name)) return [];
        return packageImport(storyFile, ref) ?? [];
      });
      const missing = used.filter((name) => {
        if (support.names.includes(name)) return false;
        const ref = story.imports.get(name);
        if (ref) return packageImport(storyFile, ref) === undefined;
        return story.declarations.has(name) && name !== 'meta';
      });
      if (missing.length > 0) {
        // Surfaces in the build log, so a story that shows code an app can't have gets fixed.
        console.warn(
          `[storyDocsImports] ${doc.id} (${path.relative(packageDir, storyFile)}): the snippet uses ${missing.join(', ')}, which neither an import nor its files give it`,
        );
      }
      const block = formatImports([
        ...packageRefs,
        ...support.imports.filter((ref) => used.includes(ref.localName)),
      ]);
      const prefix = [block, declarations]
        .filter(Boolean)
        .map((part) => `${part}\n\n`)
        .join('');
      if (!prefix) return doc;
      return {
        ...doc,
        snippet: prefix + doc.snippet,
        ...(doc.template && { template: [prefix, ...doc.template] }),
      };
    }, payload.stories),
  };
}

/**
 * The declarations of `support` that the snippet uses, directly or through each other, as code.
 * `analyzeStoryFile` also follows the story's args, such as `...base.args`, which the snippet
 * shows as values.
 */
function usedDeclarations(support: StorySupport, snippet: string): string {
  type Declaration = StorySupport['declarations'][number];
  const close = (
    kept: Set<Declaration>,
    used: Set<string>,
  ): Set<Declaration> => {
    const more = support.declarations.filter(
      (declaration) =>
        !kept.has(declaration) &&
        declaration.names.some((name) => used.has(name)),
    );
    return more.length === 0
      ? kept
      : close(
          new Set([...kept, ...more]),
          new Set([
            ...used,
            ...more.flatMap(({ code }) => usedIdentifiers(code)),
          ]),
        );
  };
  const kept = close(new Set(), new Set(usedIdentifiers(snippet)));
  return support.declarations
    .filter((declaration) => kept.has(declaration))
    .map(({ code }) => code)
    .join('\n\n');
}

/**
 * How an app imports a name the story file imports, or `undefined` for a name it can't import:
 * one from Storybook, or from a local module that `analyzeStoryFile` didn't make a file of.
 */
function packageImport(
  storyFile: string,
  ref: LocalImport,
): ImportRef | undefined {
  const { specifier, ...binding } = ref;
  if (
    specifier === 'storybook' ||
    specifier.startsWith('storybook/') ||
    specifier.startsWith('@storybook/')
  ) {
    return undefined;
  }
  if (!isLocalModule(specifier)) return { module: specifier, ...binding };
  const file = resolveModule(storyFile, specifier);
  const entryPoint =
    file?.startsWith(path.join(packageDir, 'src')) && binding.kind === 'named'
      ? packageEntryPoints().get(binding.importedName)
      : undefined;
  return entryPoint ? { module: entryPoint, ...binding } : undefined;
}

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

/** The names a snippet refers to. */
function usedIdentifiers(snippet: string): string[] {
  return referencedNames(
    ts.createSourceFile(
      'snippet.tsx',
      snippet,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    ),
  );
}
