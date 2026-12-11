import { generateUid, loadCsf } from 'storybook/internal/csf-tools';
import type { Plugin } from 'vite';
import { analyzeStoryFile } from './storySupportCode.js';

/**
 * Appends code that sets `parameters.udirSupportFiles` on every story whose example uses local
 * files, such as `./schools` or a CSS module, so `Canvas` can show them in tabs next to the
 * story's code. The story-docs provider adds the matching imports to the snippet.
 */
export function addStorySupportFiles(code: string, fileName: string): string {
  const support = [...analyzeStoryFile(fileName, code)].filter(
    ([, { files }]) => files.length > 0,
  );
  if (!support.length) return code;
  // Stories of one file often share files, such as the data they render, so each file's code
  // is written once and the stories refer to it by index.
  const files = [
    ...new Map(
      support.flatMap(([, story]) =>
        story.files.map((file) => [JSON.stringify(file), file] as const),
      ),
    ).keys(),
  ];
  const entries = support.map(
    ([exportName, story]) =>
      `[${exportName}, [${story.files.map((file) => files.indexOf(JSON.stringify(file))).join(', ')}]]`,
  );
  const csf = loadCsf(code, {
    fileName,
    makeTitle: (title) => title || 'Story',
  }).parse();
  // Collision-free local names for the `isStory` import and the files added at the end of the file.
  const isStory = generateUid(csf.editor.scopes, 'udirIsStory');
  const filesName = generateUid(csf.editor.scopes, 'udirSupportFiles');
  return `${code}
import { isStory as ${isStory} } from 'storybook/internal/csf';
const ${filesName} = [${files.join(',\n')}];
for (const [story, indices] of [${entries.join(',\n')}]) {
  const annotations = ${isStory}(story) ? story.input : story;
  annotations.parameters = {
    ...annotations.parameters,
    udirSupportFiles: indices.map((index) => ${filesName}[index]),
  };
}`;
}

export function storySupportFilesPlugin(): Plugin {
  return {
    name: 'udir-story-support-files',
    enforce: 'pre',
    transform(code, id) {
      if (!/\.stories\.[jt]sx?$/.test(id) || id.includes('/node_modules/'))
        return;
      try {
        const transformed = addStorySupportFiles(code, id);
        if (transformed === code) return;
        return { code: transformed, map: null };
      } catch (error) {
        this.warn(
          `Could not collect the support files of ${id}: ${String(error)}`,
        );
        return;
      }
    },
  };
}
