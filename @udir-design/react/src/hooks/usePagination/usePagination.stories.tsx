import { useState } from 'react';
import preview from '.storybook/preview';
import type { DecoratorType } from '.storybook/types';
import { Pagination } from 'src/components/pagination';
import { type UsePaginationProps, usePagination } from './usePagination';

const meta = preview.meta<UsePaginationProps, DecoratorType>({
  title: 'Hooks/usePagination',
  // @ts-expect-error -- A hook isn't a component, but Storybook reads its options from it.
  component: usePagination,
  tags: ['digdir'],
  parameters: {
    componentOrigin: { originator: 'digdir' },
  },
});

export const Preview = meta.story({
  args: {
    currentPage: 2,
    totalPages: 10,
    showPages: 7,
  },
  decorators: [
    // Starts the story over when the `currentPage` control changes, since the story only reads it
    // as the initial page
    (Story, { args }) => <Story key={args.currentPage} />,
  ],
  render(args) {
    const [currentPage, setCurrentPage] = useState(args.currentPage);
    const { pages, nextButtonProps, prevButtonProps } = usePagination({
      ...args,
      currentPage,
      setCurrentPage,
    });

    return (
      <Pagination aria-label="Sidenavigering">
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Button aria-label="Forrige side" {...prevButtonProps}>
              Forrige
            </Pagination.Button>
          </Pagination.Item>
          {pages.map(({ page, itemKey, buttonProps }) => (
            <Pagination.Item key={itemKey}>
              {typeof page === 'number' && (
                <Pagination.Button aria-label={`Side ${page}`} {...buttonProps}>
                  {page}
                </Pagination.Button>
              )}
            </Pagination.Item>
          ))}
          <Pagination.Item>
            <Pagination.Button aria-label="Neste side" {...nextButtonProps}>
              Neste
            </Pagination.Button>
          </Pagination.Item>
        </Pagination.List>
      </Pagination>
    );
  },
});
