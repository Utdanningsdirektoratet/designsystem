import type { DocsTypes } from '@storybook/addon-docs';
import { DocsContainer } from '.storybook/docs/components/DocsContainer';
import customTheme from '.storybook/docs/customTheme';
import type { MdxComponentOverrides } from '.storybook/types';
import { componentOverrides } from './ComponentOverrides';
import { hideTocForIds } from './components/HideToc';

export const docsParameters: DocsTypes['parameters']['docs'] & {
  components?: MdxComponentOverrides;
} = {
  lang: 'nb',
  container: DocsContainer,
  // Show Storybook's generated snippet for every story, also those whose `render` takes no args.
  // Otherwise those show the source of the whole story object, `play` function included.
  source: { type: 'dynamic' },
  // Configure the table of contents
  toc: {
    title: 'På denne siden',
    headingSelector: 'h2',
    unsafeTocbotOptions: {
      headingObjectCallback(obj: object): object | void {
        if (hideTocForIds.size > 0) {
          const params = new URLSearchParams(window.location.search);
          const pageId = params.get('id');
          if (pageId && hideTocForIds.has(pageId)) {
            return;
          }
        }
        return obj;
      },
    },
  },
  theme: customTheme,
  components: componentOverrides,
};
