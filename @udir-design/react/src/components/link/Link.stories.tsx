import { EnvelopeClosedIcon, FilePdfFillIcon } from '@udir-design/icons';
import preview from '.storybook/preview';
import { css } from '.storybook/utils/css';
import { Label } from 'src/components/typography/label';
import { Paragraph } from 'src/components/typography/paragraph';
import { Link } from './Link';

const meta = preview.meta({
  component: Link,
  tags: ['digdir'],
  parameters: {
    componentOrigin: {
      originator: 'digdir',
      details: 'Vi har fjernet mulighet for fargevalg.',
    },
    layout: 'centered',
  },
  args: {
    children: undefined,
  },
});

const udirLink = 'https://udir.no/';

export const Preview = meta.story({
  args: {
    href: udirLink,
    children: 'Gå til udir.no',
  },
});

export const InText = meta.story({
  render: (args) => (
    <Paragraph>
      Designsystemet må ses i sammenheng med{' '}
      <Link href="https://www.udir.no/om-udir/mal-og-oppgaver/" {...args}>
        Udirs mål og oppgaver
      </Link>
      .
    </Paragraph>
  ),
});

export const WithIcon = meta.story({
  args: {
    href: 'mailto:post@udir.no',
  },
  render: (args) => (
    <Link {...args}>
      <EnvelopeClosedIcon aria-hidden />
      <span>Kontakt oss</span>
    </Link>
  ),
});

export const LongLink = meta.story({
  parameters: {
    customStyles: { width: '200px' },
  },
  render: (args) => (
    <Paragraph>
      <Link href="/" {...args}>
        Dette er en lenke som brekker over flere linjer
      </Link>
    </Paragraph>
  ),
});

export const File = meta.story({
  args: {
    href: 'https://www.udir.no/api/PdfApi/PrintPageAsPdfDocument/224209',
  },
  render: (args) => (
    <Link {...args}>
      <FilePdfFillIcon aria-hidden />
      <span>Samisk i barnehagen (PDF, 299KB)</span>
    </Link>
  ),
});

export const Focused = meta.story({
  args: Preview.input.args,
  parameters: {
    pseudo: {
      focusVisible: true,
    },
  },
});

export const PseudoStates = meta.story({
  args: Preview.input.args,
  parameters: {
    pseudo: {
      hover: ['.hover'],
      active: ['.active'],
      focusVisible: ['.focusVisible'],
      visited: ['.visited'],
    },
    css: css`
      .link-example-main {
        display: grid;
        grid-template-columns: repeat(2, auto);
        gap: var(--ds-size-4);
        align-items: center;
      }
    `,
  },
  render: (args) => (
    <div className="link-example-main">
      <Label data-size="sm">Default</Label>
      <Link {...args} />
      <Label data-size="sm">Hover</Label>
      <Link {...args} className="hover" />
      <Label data-size="sm">Pressed</Label>
      <Link {...args} className="hover active" />
      <Label data-size="sm">Focused</Label>
      <Link {...args} className="focusVisible" />
      <Label data-size="sm">Visited</Label>
      <Link {...args} className="visited" />
      <Label data-size="sm">Visited and hover</Label>
      <Link {...args} className="visited hover" />
    </div>
  ),
});
