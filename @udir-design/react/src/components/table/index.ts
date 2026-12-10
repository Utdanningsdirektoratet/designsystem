import {
  TableBody as DigdirTableBody,
  type TableBodyProps as DigdirTableBodyProps,
  TableCell as DigdirTableCell,
  type TableCellProps as DigdirTableCellProps,
  TableFoot as DigdirTableFoot,
  type TableFootProps as DigdirTableFootProps,
  TableHead as DigdirTableHead,
  type TableHeadProps as DigdirTableHeadProps,
  TableHeaderCell as DigdirTableHeaderCell,
  type TableHeaderCellProps as DigdirTableHeaderCellProps,
  TableRow as DigdirTableRow,
  type TableRowProps as DigdirTableRowProps,
} from '@digdir/designsystemet-react';
import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';
import type { WithoutDataAttributes } from '../dataAttributes';
import { Table as TableRoot, type TableProps } from './Table';

// Color and size are set on `Table`.
type TableHeadProps = WithoutDataAttributes<
  DigdirTableHeadProps,
  'data-color' | 'data-size'
>;
type TableBodyProps = WithoutDataAttributes<
  DigdirTableBodyProps,
  'data-color' | 'data-size'
>;
type TableFootProps = WithoutDataAttributes<
  DigdirTableFootProps,
  'data-color' | 'data-size'
>;
type TableRowProps = WithoutDataAttributes<
  DigdirTableRowProps,
  'data-color' | 'data-size'
>;
type TableCellProps = WithoutDataAttributes<
  DigdirTableCellProps,
  'data-color' | 'data-size'
>;
type TableHeaderCellProps = WithoutDataAttributes<
  DigdirTableHeaderCellProps,
  'data-color' | 'data-size'
>;

const TableHead = DigdirTableHead as ForwardRefExoticComponent<
  TableHeadProps & RefAttributes<ComponentRef<typeof DigdirTableHead>>
>;
const TableBody = DigdirTableBody as ForwardRefExoticComponent<
  TableBodyProps & RefAttributes<ComponentRef<typeof DigdirTableBody>>
>;
const TableFoot = DigdirTableFoot as ForwardRefExoticComponent<
  TableFootProps & RefAttributes<ComponentRef<typeof DigdirTableFoot>>
>;
const TableRow = DigdirTableRow as ForwardRefExoticComponent<
  TableRowProps & RefAttributes<ComponentRef<typeof DigdirTableRow>>
>;
const TableCell = DigdirTableCell as ForwardRefExoticComponent<
  TableCellProps & RefAttributes<ComponentRef<typeof DigdirTableCell>>
>;
const TableHeaderCell = DigdirTableHeaderCell as ForwardRefExoticComponent<
  TableHeaderCellProps &
    RefAttributes<ComponentRef<typeof DigdirTableHeaderCell>>
>;

const Table = Object.assign(TableRoot, {
  Head: TableHead,
  Body: TableBody,
  Row: TableRow,
  Cell: TableCell,
  HeaderCell: TableHeaderCell,
  Foot: TableFoot,
});

Table.displayName = 'Table';

export type {
  TableBodyProps,
  TableCellProps,
  TableFootProps,
  TableHeadProps,
  TableHeaderCellProps,
  TableProps,
  TableRowProps,
};
export {
  Table,
  TableBody,
  TableCell,
  TableFoot,
  TableHead,
  TableHeaderCell,
  TableRow,
};
