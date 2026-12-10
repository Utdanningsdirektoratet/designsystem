import { withResponsiveDataSize } from '.storybook/decorators/withResponsiveDataSize';
import preview from '.storybook/preview';
import type { DecoratorType } from '.storybook/types';
import { FormNavigation } from 'src/components/formNavigation';
import type { UseFormNavigationProps } from './useFormNavigation';
import { useFormNavigation } from './useFormNavigation';

const meta = preview.meta<UseFormNavigationProps, DecoratorType>({
  title: 'Hooks/useFormNavigation',
  // @ts-expect-error -- A hook isn't a component, but Storybook reads its options from it.
  component: useFormNavigation,
  tags: ['udir'],
  parameters: {
    componentOrigin: {
      originator: 'self',
    },
    chromatic: { disableSnapshot: true },
    customStyles: {
      display: 'flex',
      justifyContent: 'center',
      margin: '0 auto',
    },
  },
  decorators: [withResponsiveDataSize],
  argTypes: {
    onChange: { action: 'onChange' },
  },
});

export const Preview = meta.story({
  args: {
    value: 'info',
  },
  render(args) {
    const { getStepProps, getGroupProps } = useFormNavigation(args);

    const group = getGroupProps(['step1', 'step2']);

    return (
      <FormNavigation>
        <FormNavigation.Step {...getStepProps('info')}>
          Infoside
        </FormNavigation.Step>
        <FormNavigation.Group title="Seksjon" {...group}>
          <FormNavigation.Step {...getStepProps('step1')}>
            Første steg
          </FormNavigation.Step>
          <FormNavigation.Step {...getStepProps('step2')}>
            Andre steg
          </FormNavigation.Step>
        </FormNavigation.Group>
      </FormNavigation>
    );
  },
});
