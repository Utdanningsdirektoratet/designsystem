import {
  type UsePaginationProps,
  usePagination as useDigdirPagination,
} from '@digdir/designsystemet-react';
import { useMemo } from 'react';
import type { PaginationButtonProps } from '../../components/pagination';

/** What {@link usePagination} returns. */
type UsePaginationReturn = {
  /** Number of steps */
  pages: {
    /**
     * Page number or "ellipsis" for the ellipsis item
     */
    page: string | number;
    /**
     * Unique key for the item
     */
    itemKey: string;
    /**
     * Properties to spread on Pagination.Button
     */
    buttonProps: PaginationButtonProps | null;
  }[];
  /** Properties to spread on Pagination.Button used for previous navigation */
  prevButtonProps: PaginationButtonProps;
  /** Properties to spread on Pagination.Button used for next navigation */
  nextButtonProps: PaginationButtonProps;
  /** Indication if previous page action should be shown or not */
  hasPrev: boolean;
  /** Indication if next page action should be shown or not */
  hasNext: boolean;
};

export type { UsePaginationProps, UsePaginationReturn };

// Overriding the hook to add aria-disabled and remove aria-hidden on prev/next buttons
// Fixes accessibility issues and communicates unavailable state instead of hiding controls: https://jira.udir.no/secure/RapidBoard.jspa?rapidView=534&projectKey=DESIGN&view=detail&selectedIssue=DESIGN-472#
export const overridePaginationAria = (
  pagination: ReturnType<typeof useDigdirPagination>,
) => {
  return {
    ...pagination,
    prevButtonProps: {
      ...pagination.prevButtonProps,
      'aria-hidden': undefined,
      'aria-disabled': !pagination.hasPrev || undefined,
    },
    nextButtonProps: {
      ...pagination.nextButtonProps,
      'aria-hidden': undefined,
      'aria-disabled': !pagination.hasNext || undefined,
    },
  };
};

export const usePagination = (
  props: UsePaginationProps,
): UsePaginationReturn => {
  const pagination = useDigdirPagination(props);
  // Digdir types the button props with any `data-color`, but sets none, so they fit our
  // `Pagination.Button`, which only takes `neutral` and `danger`.
  return useMemo(
    () => overridePaginationAria(pagination),
    [pagination],
  ) as UsePaginationReturn;
};
