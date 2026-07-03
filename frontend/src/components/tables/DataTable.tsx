import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export interface DataTableColumn<Row> {
  id: string;
  header: string;
  cell: (row: Row) => ReactNode;
  sortValue?: (row: Row) => string | number;
  align?: 'left' | 'center' | 'right';
}

interface DataTableProps<Row> {
  rows: readonly Row[];
  columns: readonly DataTableColumn<Row>[];
  getRowId: (row: Row) => string;
  caption: string;
  searchValue?: (row: Row) => string;
  searchPlaceholder?: string;
  selectable?: boolean;
  defaultPageSize?: number;
  pageSizeOptions?: readonly number[];
  emptyMessage?: string;
  onSelectionChange?: (selectedIds: readonly string[]) => void;
}

type SortState = { columnId: string; direction: 'ascending' | 'descending' } | null;

function compareValues(left: string | number, right: string | number) {
  if (typeof left === 'number' && typeof right === 'number') {
    return left - right;
  }

  return String(left).localeCompare(String(right), undefined, {
    numeric: true,
    sensitivity: 'base',
  });
}

function SelectionCheckbox({
  checked,
  indeterminate = false,
  label,
  onChange,
}: {
  checked: boolean;
  indeterminate?: boolean;
  label: string;
  onChange: () => void;
}) {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  return (
    <input
      ref={ref}
      className="data-table-checkbox"
      type="checkbox"
      checked={checked}
      aria-label={label}
      onChange={onChange}
    />
  );
}

export function DataTable<Row>({
  rows,
  columns,
  getRowId,
  caption,
  searchValue,
  searchPlaceholder = 'Search…',
  selectable = false,
  defaultPageSize = 5,
  pageSizeOptions = [5, 10, 20],
  emptyMessage = 'No matching records.',
  onSelectionChange,
}: DataTableProps<Row>) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortState>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(defaultPageSize);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());

  const processedRows = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    let nextRows = normalizedQuery && searchValue
      ? rows.filter((row) => searchValue(row).toLocaleLowerCase().includes(normalizedQuery))
      : [...rows];

    if (sort) {
      const column = columns.find((candidate) => candidate.id === sort.columnId);

      if (column?.sortValue) {
        nextRows = [...nextRows].sort((left, right) => {
          const result = compareValues(column.sortValue!(left), column.sortValue!(right));
          return sort.direction === 'ascending' ? result : -result;
        });
      }
    }

    return nextRows;
  }, [columns, query, rows, searchValue, sort]);

  const pageCount = Math.max(1, Math.ceil(processedRows.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageRows = processedRows.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const pageIds = pageRows.map(getRowId);
  const selectedOnPage = pageIds.filter((id) => selectedIds.has(id)).length;
  const allPageSelected = pageIds.length > 0 && selectedOnPage === pageIds.length;

  useEffect(() => {
    setPage(1);
  }, [pageSize, query]);

  function updateSelection(next: Set<string>) {
    setSelectedIds(next);
    onSelectionChange?.([...next]);
  }

  function toggleRow(id: string) {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    updateSelection(next);
  }

  function togglePage() {
    const next = new Set(selectedIds);
    pageIds.forEach((id) => {
      if (allPageSelected) next.delete(id);
      else next.add(id);
    });
    updateSelection(next);
  }

  function toggleSort(column: DataTableColumn<Row>) {
    if (!column.sortValue) return;

    setSort((current) => {
      if (current?.columnId !== column.id) {
        return { columnId: column.id, direction: 'ascending' };
      }

      if (current.direction === 'ascending') {
        return { columnId: column.id, direction: 'descending' };
      }

      return null;
    });
  }

  const firstRecord = processedRows.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const lastRecord = Math.min(currentPage * pageSize, processedRows.length);

  return (
    <div className="data-table-component">
      <div className="data-table-toolbar">
        {searchValue && (
          <label className="data-table-search">
            <span className="a11y-visually-hidden">Search {caption}</span>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="m13 13 4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            <input
              value={query}
              type="search"
              placeholder={searchPlaceholder}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        )}
        {selectable && selectedIds.size > 0 && (
          <span className="data-table-selection-count">{selectedIds.size} selected</span>
        )}
      </div>

      <div className="table-scroll">
        <table className="data-table data-table-hover">
          <caption>{caption}</caption>
          <thead>
            <tr>
              {selectable && (
                <th className="data-table-select-cell" scope="col">
                  <SelectionCheckbox
                    checked={allPageSelected}
                    indeterminate={selectedOnPage > 0 && !allPageSelected}
                    label="Select all rows on this page"
                    onChange={togglePage}
                  />
                </th>
              )}
              {columns.map((column) => {
                const direction = sort?.columnId === column.id ? sort.direction : undefined;
                return (
                  <th
                    key={column.id}
                    scope="col"
                    aria-sort={direction ?? (column.sortValue ? 'none' : undefined)}
                    className={column.align ? `data-table-${column.align}` : undefined}
                  >
                    {column.sortValue ? (
                      <button className="data-table-sort" type="button" onClick={() => toggleSort(column)}>
                        <span>{column.header}</span>
                        <span aria-hidden="true">{direction === 'ascending' ? '↑' : direction === 'descending' ? '↓' : '↕'}</span>
                      </button>
                    ) : column.header}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 ? (
              <tr>
                <td className="data-table-empty" colSpan={columns.length + (selectable ? 1 : 0)}>
                  {emptyMessage}
                </td>
              </tr>
            ) : pageRows.map((row) => {
              const id = getRowId(row);
              const selected = selectedIds.has(id);
              return (
                <tr key={id} className={selected ? 'is-selected' : undefined}>
                  {selectable && (
                    <td className="data-table-select-cell">
                      <SelectionCheckbox checked={selected} label={`Select row ${id}`} onChange={() => toggleRow(id)} />
                    </td>
                  )}
                  {columns.map((column) => (
                    <td key={column.id} className={column.align ? `data-table-${column.align}` : undefined}>
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="data-table-pagination">
        <label>
          <span>Rows</span>
          <select value={pageSize} onChange={(event) => setPageSize(Number(event.target.value))}>
            {pageSizeOptions.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
        <span>{firstRecord}–{lastRecord} of {processedRows.length}</span>
        <div className="data-table-page-actions">
          <button type="button" disabled={currentPage === 1} aria-label="Previous page" onClick={() => setPage(currentPage - 1)}>‹</button>
          <span>Page {currentPage} of {pageCount}</span>
          <button type="button" disabled={currentPage === pageCount} aria-label="Next page" onClick={() => setPage(currentPage + 1)}>›</button>
        </div>
      </div>
    </div>
  );
}
