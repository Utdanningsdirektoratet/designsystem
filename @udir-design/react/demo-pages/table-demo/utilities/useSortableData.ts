import { useMemo, useState } from 'react';

export type SortDirection = 'ascending' | 'descending' | undefined;

/** Maps a field to the value it is sorted by, when that differs from the field itself. */
type SortValues<T> = Partial<Record<keyof T, (item: T) => string | number>>;

const noSortValues = {};

function useSortableData<T>(
  data: T[],
  initialField: keyof T | null = null,
  sortValues: SortValues<T> = noSortValues,
) {
  const [sortField, setSortField] = useState<keyof T | null>(initialField);
  const [sortDirection, setSortDirection] = useState<SortDirection>(undefined);

  const sortedData = useMemo(() => {
    if (!sortField || !sortDirection) return data;
    const valueOf = sortValues[sortField] ?? ((item: T) => item[sortField]);
    return [...data].sort((a, b) => {
      const [aValue, bValue] = [valueOf(a), valueOf(b)];
      if (aValue < bValue) return sortDirection === 'ascending' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'ascending' ? 1 : -1;
      return 0;
    });
  }, [data, sortField, sortDirection, sortValues]);

  const handleSort = (field: keyof T) => {
    if (sortField === field && sortDirection === 'descending') {
      setSortField(null);
      setSortDirection(undefined);
    } else {
      setSortField(field);
      setSortDirection(
        sortField === field && sortDirection === 'ascending'
          ? 'descending'
          : 'ascending',
      );
    }
  };

  const setSort = (field: keyof T | null, direction: SortDirection) => {
    setSortField(field);
    setSortDirection(direction);
  };

  return { sortedData, sortField, sortDirection, handleSort, setSort };
}

export default useSortableData;
