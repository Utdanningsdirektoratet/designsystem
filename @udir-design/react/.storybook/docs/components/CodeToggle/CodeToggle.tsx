import { Source, Unstyled } from '@storybook/addon-docs/blocks';
import { type ComponentProps, useState } from 'react';
import { CodeIcon } from '@udir-design/icons';
import { Button } from 'src/components/button/Button';

/** A button that shows or hides a code block, for code that is too long to show by default */
export function CodeToggle({
  code,
  language,
  label,
}: {
  code: string;
  language: ComponentProps<typeof Source>['language'];
  /** What the code is, e.g. "CSS kildekode". The button says "Vis …" or "Skjul …" */
  label: string;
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
      {open && <Source code={code} language={language} />}
    </Unstyled>
  );
}
