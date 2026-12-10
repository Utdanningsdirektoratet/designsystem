import {
  Paragraph as DigdirParagraph,
  type ParagraphProps as DigdirParagraphProps,
} from '@digdir/designsystemet-react';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';

// `data-color` has no visible effect on a paragraph's text.
type ParagraphProps = Omit<DigdirParagraphProps, 'variant' | 'data-color'>;

const Paragraph = DigdirParagraph as ForwardRefExoticComponent<
  ParagraphProps & RefAttributes<ComponentRef<typeof DigdirParagraph>>
>;

export type { ParagraphProps };
export { Paragraph };
