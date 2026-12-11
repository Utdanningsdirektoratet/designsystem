import { execSync } from 'node:child_process';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineMain } from '@storybook/react-vite/node';
import remarkGfm from 'remark-gfm';
import type { Plugin, UserConfig } from 'vite';
import { servePagefindIndexPlugin } from './search/servePagefindIndex.js';
import { createTierIndexers } from './utils/createTierIndexers.js';
import { withStoryImports } from './utils/storyDocsImports.js';
import { storySourceLocationPlugin } from './utils/storySourceLocationPlugin.js';
import { storySupportFilesPlugin } from './utils/storySupportFilesPlugin.js';

export default defineMain({
  stories: ['../src/**/*.@(mdx|stories.@(js|jsx|ts|tsx))'],
  storySorts: [
    {
      order: [
        'Introduksjon',
        'design-tokens',
        ['Oversikt', '*'],
        'iconsandsymbols',
        ['Retningslinjer', 'Ikoner'],
        'demo',
        'patterns',
        ['Introduksjon'],
        'components',
      ],
    },
  ],

  addons: [
    getAbsolutePath('@storybook/addon-a11y'),
    getAbsolutePath('storybook-addon-pseudo-states'),
    getAbsolutePath('@storybook/addon-vitest'),
    {
      name: getAbsolutePath('@storybook/addon-docs'),
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: {
            remarkPlugins: [remarkGfm],
          },
        },
      },
    },
  ],

  framework: {
    name: getAbsolutePath('@storybook/react-vite'),
    options: {
      builder: {
        viteConfigPath: 'vite.config.ts',
      },
    },
  },

  core: {
    disableWhatsNewNotifications: true,
  },

  features: {
    sidebarOnboardingChecklist: false,
  },

  experimental_indexers: createTierIndexers,

  experimental_docgenProvider: async (existing = []) => [
    ...existing,
    {
      moduleSpecifier: fileURLToPath(
        new URL('./utils/normalizeDocgen.ts', import.meta.url),
      ),
    },
  ],

  experimental_storyDocsProvider: withStoryImports,

  async viteFinal(cfg) {
    const { mergeConfig } = await import('vite');
    process.env['IS_STORYBOOK'] = 'true';
    const githubActionsHeadRef = process.env['GITHUB_HEAD_REF'];
    const branchName = githubActionsHeadRef
      ? // In GitHub Actions, HEAD is in detached state, so we get the branch name from a var set by GitHub
        githubActionsHeadRef.replace(/^refs\/heads\//, '')
      : // When running locally we just get the branch name currently checked out
        execSync('git rev-parse --abbrev-ref HEAD').toString().trimEnd();

    // Disable unplugin:dts plugin, since it logs "You are building a library that may not need to generate declaration files"
    cfg.plugins = cfg.plugins?.filter(
      (p) => (p as Plugin).name !== 'unplugin-dts',
    );

    return mergeConfig(cfg, {
      logLevel: 'warn',
      define: {
        __GIT_BRANCH__: JSON.stringify(branchName),
      },
      build: {
        cssCodeSplit: false,
        chunkSizeWarningLimit: Infinity,
      },
      plugins: [
        storySourceLocationPlugin(),
        storySupportFilesPlugin(),
        fixStorybookMockerEntryPlugin(),
        servePagefindIndexPlugin(),
      ],
      optimizeDeps: {
        /*
        Sometimes we get a message like this, and then tests fail:
        > [vite] (client) ✨ new dependencies optimized: <dependency-name>
        > [vitest] Vite unexpectedly reloaded a test. This may cause tests to fail,
        >   lead to flaky behaviour or duplicated test runs.
        > For a stable experience, please add mentioned dependencies to your config's
        >   `optimizeDeps.include` field manually.
        > [vite] (client) ✨ optimized dependencies changed. reloading

        This indicates that some dependencies
        */
        // The source-location transform injects this import after dependency
        // scanning. Prebundle it to avoid reoptimization during browser tests.
        include: ['react/jsx-dev-runtime', 'storybook/internal/csf'],
      },
      server: {
        proxy: {
          '/typedoc': {
            target: 'http://localhost:8090',
            rewrite: (path) => path.replace(/^\/typedoc/, ''),
          },
        },
      },
    } satisfies UserConfig);
  },

  tags: {
    // Configure stories with the 'snapshot' tag to only be visible in development.
    // In production, they will be picked up by snapshot tests etc but not be visible.
    snapshot: {
      hideFromAutodocs: false,
      hideFromSidebar: process.env.NODE_ENV !== 'development',
    },
  },
});

/**
 * Fixes path to vite-inject-mocker-entry.js so it works when Storybook is hosted on a subpath
 * Credit to Github user tmkx: https://github.com/storybookjs/storybook/issues/32428#issuecomment-3338819831
 */
function fixStorybookMockerEntryPlugin(): Plugin {
  return {
    name: 'fix-storybook-mocker-entry',
    enforce: 'post',
    transformIndexHtml(html) {
      // https://github.com/storybookjs/storybook/blob/2657cc33826d1abf76334f94fef4b82b10f1e1c0/code/core/src/core-server/presets/vitePlugins/vite-inject-mocker/plugin.ts#L11
      const entryPath = '/vite-inject-mocker-entry.js';
      return html.replace(`"${entryPath}"`, `".${entryPath}"`);
    },
  };
}

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that are set up within a monorepo.
 */
function getAbsolutePath(value: string): string {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}
