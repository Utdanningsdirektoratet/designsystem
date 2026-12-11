import { Unstyled } from '@storybook/addon-docs/blocks';
import { useState } from 'react';
import { CodeIcon } from '@udir-design/icons';
import { Button } from 'src/components/button/Button';
import { type CodeFile, CodeTabs } from '../CodeTabs/CodeTabs';

/** A button that shows and hides code that isn't a story's, such as a pattern's CSS file */
export function CodeToggle({
  files,
  label = 'kildekode',
}: {
  files: CodeFile[];
  /**
   * What the code is, such as "hjelpekomponentene". The button says "Vis …" or "Skjul …". Set it
   * when several toggles are close together, so the buttons don't all have the same name.
   */
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Unstyled>
      <Button
        variant="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <CodeIcon aria-hidden />
        {open ? `Skjul ${label}` : `Vis ${label}`}
      </Button>
      {open && <CodeTabs files={files} />}
    </Unstyled>
  );
}
