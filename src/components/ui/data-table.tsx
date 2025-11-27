/**
 * DataTable Component
 *
 * A generic, feature-rich table component built on TanStack Table.
 *
 * Features:
 * - Pagination with customizable page sizes
 * - Row selection with checkboxes
 * - Sortable columns
 * - Expandable/collapsible rows for nested data
 * - Loading and empty states
 * - Fully typed with TypeScript
 *
 * @example
 * ```tsx
 * const columns: ColumnDef<Person>[] = [
 *   { accessorKey: 'name', header: 'Name' },
 *   { accessorKey: 'email', header: 'Email' },
 * ]
 *
 * <DataTable
 *   data={people}
 *   columns={columns}
 *   enablePagination
 *   enableSorting
 *   enableRowSelection
 * />
 * ```
 */

import * as React from "react";
import {
  type Column,
  type ColumnDef,
  type ExpandedState,
  type Row,
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type RowSelectionState,
  type SortingState,
  useReactTable,
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronRight,
  ChevronDown,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
  TableCaption,
} from "@/components/ui/table";

export interface DataTableProps<TData, TValue = unknown> {
  /** Column definitions for the table */
  columns: ColumnDef<TData, TValue>[];
  /** Data to display in the table */
  data: TData[];
  /** Enable pagination controls */
  enablePagination?: boolean;
  /** Enable row selection with checkboxes */
  enableRowSelection?: boolean;
  /** Enable column sorting */
  enableSorting?: boolean;
  /** Enable row expanding for nested data */
  enableExpanding?: boolean;
  /** Function to get sub-rows for expandable rows */
  getSubRows?: (row: TData) => TData[] | undefined;
  /** Custom render function for expanded row content */
  renderExpandedContent?: (row: Row<TData>) => React.ReactNode;
  /** Available page size options */
  pageSizeOptions?: number[];
  /** Default page size */
  defaultPageSize?: number;
  /** Show loading state */
  isLoading?: boolean;
  /** Empty state message */
  emptyMessage?: string;
  /** Callback when row selection changes */
  onRowSelectionChange?: (selectedRows: TData[]) => void;
  /** Additional table class name */
  className?: string;
  /** Optional caption for the table */
  caption?: string;
}

export function DataTable<TData, TValue = unknown>({
  columns,
  data,
  enablePagination = false,
  enableRowSelection = false,
  enableSorting = false,
  enableExpanding = false,
  getSubRows,
  renderExpandedContent,
  pageSizeOptions = [10, 20, 50, 100],
  defaultPageSize = 10,
  isLoading = false,
  emptyMessage = "No data available.",
  onRowSelectionChange,
  className,
  caption,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [expanded, setExpanded] = React.useState<ExpandedState>({});
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: defaultPageSize,
  });

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    // Conditionally enable features
    ...(enablePagination && {
      getPaginationRowModel: getPaginationRowModel(),
      onPaginationChange: setPagination,
    }),
    ...(enableSorting && {
      getSortedRowModel: getSortedRowModel(),
      onSortingChange: setSorting,
    }),
    ...(enableRowSelection && {
      onRowSelectionChange: setRowSelection,
      enableRowSelection: true,
    }),
    ...(enableExpanding && {
      getExpandedRowModel: getExpandedRowModel(),
      onExpandedChange: setExpanded,
      getSubRows,
      ...(renderExpandedContent && {
        getRowCanExpand: () => true,
      }),
    }),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      ...(enableSorting && { sorting }),
      ...(enableRowSelection && { rowSelection }),
      ...(enableExpanding && { expanded }),
      ...(enablePagination && { pagination }),
    },
  });

  // Notify parent of selection changes
  React.useEffect(() => {
    if (enableRowSelection && onRowSelectionChange) {
      const selectedRows = table
        .getFilteredSelectedRowModel()
        .rows.map((row) => row.original);
      onRowSelectionChange(selectedRows);
    }
  }, [rowSelection, enableRowSelection, onRowSelectionChange, table]);

  const renderPagination = () => {
    if (!enablePagination) return null;

    const pageCount = table.getPageCount();
    const currentPage = table.getState().pagination.pageIndex;

    // Generate page numbers to show
    const getPageNumbers = () => {
      const pages: (number | "ellipsis")[] = [];
      const maxVisible = 5;

      if (pageCount <= maxVisible) {
        return Array.from({ length: pageCount }, (_, i) => i);
      }

      // Always show first page
      pages.push(0);

      if (currentPage > 2) {
        pages.push("ellipsis");
      }

      // Show pages around current
      for (
        let i = Math.max(1, currentPage - 1);
        i <= Math.min(pageCount - 2, currentPage + 1);
        i++
      ) {
        pages.push(i);
      }

      if (currentPage < pageCount - 3) {
        pages.push("ellipsis");
      }

      // Always show last page
      if (pageCount > 1) {
        pages.push(pageCount - 1);
      }

      return pages;
    };

    return (
      <TableFooter>
        <TableRow>
          <TableCell colSpan={columns.length} className="py-3">
            <div className="grid grid-cols-3 items-center gap-4">
              <div className="flex items-center gap-2">
                <p className="whitespace-nowrap text-sm text-muted-foreground">
                  Rows per page
                </p>
                <Select
                  value={table.getState().pagination.pageSize.toString()}
                  onValueChange={(value) => {
                    table.setPageSize(Number(value));
                  }}
                >
                  <SelectTrigger className="h-8 w-[70px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {pageSizeOptions.map((size) => (
                      <SelectItem key={size} value={size.toString()}>
                        {size}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {table.getFilteredSelectedRowModel().rows.length > 0 && (
                  <p className="whitespace-nowrap text-sm text-muted-foreground">
                    {table.getFilteredSelectedRowModel().rows.length} of{" "}
                    {table.getFilteredRowModel().rows.length} row(s) selected
                  </p>
                )}
              </div>

              <div className="flex justify-center">
                <Pagination>
                  <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={() => table.previousPage()}
                aria-disabled={!table.getCanPreviousPage()}
                className={cn(
                  !table.getCanPreviousPage() &&
                    "pointer-events-none opacity-50",
                )}
              />
            </PaginationItem>

            {getPageNumbers().map((page, index) =>
              page === "ellipsis" ? (
                <PaginationItem key={`ellipsis-${index}`}>
                  <PaginationEllipsis />
                </PaginationItem>
              ) : (
                <PaginationItem key={page}>
                  <PaginationLink
                    onClick={() => table.setPageIndex(page)}
                    isActive={currentPage === page}
                  >
                    {page + 1}
                  </PaginationLink>
                </PaginationItem>
              ),
            )}

            <PaginationItem>
              <PaginationNext
                onClick={() => table.nextPage()}
                aria-disabled={!table.getCanNextPage()}
                className={cn(
                  !table.getCanNextPage() && "pointer-events-none opacity-50",
                )}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
              </div>

              {/* Empty third column for grid balance */}
              <div />
            </div>
          </TableCell>
        </TableRow>
      </TableFooter>
    );
  };

  return (
    <div className={cn("space-y-4", className)}>
      <div className="rounded-md border">
        <Table>
          {caption && (
            <TableCaption className="mt-0 pt-4 pb-2">
              {caption}
            </TableCaption>
          )}
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  <div className="flex items-center justify-center">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                  </div>
                </TableCell>
              </TableRow>
            ) : table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <React.Fragment key={row.id}>
                  <TableRow data-state={row.getIsSelected() && "selected"}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                  {row.getIsExpanded() && renderExpandedContent && (
                    <TableRow>
                      <TableCell colSpan={columns.length} className="p-0">
                        <div className="bg-muted/50 p-4">
                          {renderExpandedContent(row)}
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </React.Fragment>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center text-muted-foreground"
                >
                  {emptyMessage}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
          {renderPagination()}
        </Table>
      </div>
    </div>
  );
}

/**
 * Helper to create a selection column for row selection
 */
export function createSelectionColumn<TData>(): ColumnDef<TData> {
  return {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  };
}

/**
 * Helper to create an expand column for expandable rows
 */
export function createExpandColumn<TData>(): ColumnDef<TData> {
  return {
    id: "expand",
    header: ({ table }) => (
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={table.getToggleAllRowsExpandedHandler()}
        className="h-8 w-8"
      >
        {table.getIsAllRowsExpanded() ? (
          <ChevronDown className="h-4 w-4" />
        ) : (
          <ChevronRight className="h-4 w-4" />
        )}
      </Button>
    ),
    cell: ({ row }) => {
      return row.getCanExpand() ? (
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={row.getToggleExpandedHandler()}
          style={{ marginLeft: `${row.depth * 2}rem` }}
          className="h-8 w-8"
        >
          {row.getIsExpanded() ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
        </Button>
      ) : (
        <div style={{ marginLeft: `${row.depth * 2}rem` }} />
      );
    },
    enableSorting: false,
    enableHiding: false,
  };
}

/**
 * Helper to create a sortable column header
 */
export function createSortableHeader<TData>(title: string) {
  return ({ column }: { column: Column<TData> }) => {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="-ml-3 h-8 data-[state=open]:bg-accent"
      >
        <span>{title}</span>
        {column.getIsSorted() === "asc" ? (
          <ArrowUp className="ml-2 h-4 w-4" />
        ) : column.getIsSorted() === "desc" ? (
          <ArrowDown className="ml-2 h-4 w-4" />
        ) : (
          <ArrowUpDown className="ml-2 h-4 w-4" />
        )}
      </Button>
    );
  };
}
