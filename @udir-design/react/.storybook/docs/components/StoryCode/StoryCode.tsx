import type { Source } from '@storybook/addon-docs/blocks';
import camelcase from 'camelcase';
import type { ComponentProps } from 'react';
import { CodeTabs } from '../CodeTabs/CodeTabs';
import styles from './storyCode.module.css';

type SourceProps = ComponentProps<typeof Source>;

/**
 * The code of a story with `parameters.css`, as two files in tabs: the story's JSX, and the CSS
 * that readers should put in their own CSS file. `Canvas` shows it instead of Storybook's own
 * code panel, which only takes one language.
 */
export function StoryCode({
  of,
  name,
  css,
  transform,
}: {
  /** The story, as for `Canvas`. Without it, the story in context. */
  of?: SourceProps['of'];
  /** The story's name, which names the files, like `WithoutContext.tsx` and `withoutContext.css` */
  name: string;
  css: string;
  /** The story's own source transform, from `parameters.docs.source.transform` */
  transform?: SourceProps['transform'];
}) {
  // Named like the repo's own component files, such as `ProgressBar.tsx` and `progressBar.css`
  const tsxFile = `${camelcase(name, { pascalCase: true })}.tsx`;
  const cssFile = `${camelcase(name)}.css`;
  // The JSX imports the CSS file, as it would in an app, after the imports of packages that
  // the snippet starts with
  const withCssImport: NonNullable<SourceProps['transform']> = async (
    code,
    context,
  ) => {
    const transformed = transform ? await transform(code, context) : code;
    const cssImport = `import './${cssFile}';`;
    const [, packageImports, rest] =
      /^((?:import [^;]+;\n)+)\n([\s\S]*)$/.exec(transformed) ?? [];
    return packageImports === undefined || rest === undefined
      ? `${cssImport}\n\n${transformed}`
      : `${packageImports}${cssImport}\n\n${rest}`;
  };

  return (
    <CodeTabs
      className={styles.storyCode}
      files={[
        { name: tsxFile, of, transform: withCssImport },
        { name: cssFile, code: css, language: 'css' },
      ]}
    />
  );
}
