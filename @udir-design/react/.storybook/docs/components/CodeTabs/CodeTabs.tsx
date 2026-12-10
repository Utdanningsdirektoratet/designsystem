import { Source } from '@storybook/addon-docs/blocks';
import cl from 'clsx/lite';
import type { ComponentProps } from 'react';
// The tabs that Storybook's props table uses for subcomponents. `storybook/internal` has no
// stability guarantee, so check this after Storybook upgrades.
import { TabsView } from 'storybook/internal/components';
import styles from './codeTabs.module.css';

type SourceProps = ComponentProps<typeof Source>;

/** A file in `CodeTabs`: either a story's code, or code given as a string */
export type CodeFile = {
  /** The file name, which is the tab's title */
  name: string;
} & (
  | {
      /** The story, as for `Canvas`. Without it, the story in context. */
      of?: SourceProps['of'];
      /** A source transform for the story's code */
      transform?: SourceProps['transform'];
      code?: never;
    }
  | {
      /**
       * The code as it is shown. `Source` ignores `transform` for code given as a string, so apply
       * any transform the code needs before passing it here.
       */
      code: string;
      language: SourceProps['language'];
      of?: never;
    }
);

/** Several files of code, shown in tabs named after the files */
export function CodeTabs({
  files,
  className,
}: {
  files: CodeFile[];
  className?: string;
}) {
  return (
    <div className={cl('sb-unstyled', className)}>
      <TabsView
        className={styles.tabs}
        tabs={files.map((file) => ({
          id: file.name,
          title: file.name,
          children:
            file.code === undefined ? (
              // `Source` throws when `of` is present but undefined, so leave it out for the story
              // in context
              <Source
                {...(file.of ? { of: file.of } : {})}
                transform={file.transform}
                dark
              />
            ) : (
              <Source code={file.code} language={file.language} dark />
            ),
        }))}
      />
    </div>
  );
}
