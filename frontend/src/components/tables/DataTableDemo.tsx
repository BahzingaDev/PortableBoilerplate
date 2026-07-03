import { DataTable } from './DataTable';
import type { DataTableColumn } from './DataTable';

interface ProjectRow {
  id: string;
  name: string;
  owner: string;
  status: 'Active' | 'Paused' | 'Review';
  updated: string;
}

const projects: readonly ProjectRow[] = [
  { id: 'PRJ-101', name: 'Customer portal', owner: 'Amelia', status: 'Active', updated: '2026-07-02' },
  { id: 'PRJ-102', name: 'Mobile checkout', owner: 'Noah', status: 'Review', updated: '2026-06-29' },
  { id: 'PRJ-103', name: 'Design system', owner: 'Isla', status: 'Active', updated: '2026-07-01' },
  { id: 'PRJ-104', name: 'Analytics refresh', owner: 'Oliver', status: 'Paused', updated: '2026-06-20' },
  { id: 'PRJ-105', name: 'Account recovery', owner: 'Ava', status: 'Review', updated: '2026-06-30' },
  { id: 'PRJ-106', name: 'Notification centre', owner: 'Leo', status: 'Active', updated: '2026-07-03' },
  { id: 'PRJ-107', name: 'Billing migration', owner: 'Mia', status: 'Paused', updated: '2026-06-18' },
  { id: 'PRJ-108', name: 'Search improvements', owner: 'Theo', status: 'Active', updated: '2026-06-27' },
];

const columns: readonly DataTableColumn<ProjectRow>[] = [
  { id: 'name', header: 'Project', cell: (row) => <strong>{row.name}</strong>, sortValue: (row) => row.name },
  { id: 'owner', header: 'Owner', cell: (row) => row.owner, sortValue: (row) => row.owner },
  {
    id: 'status',
    header: 'Status',
    cell: (row) => <span className={`data-status data-status-${row.status.toLowerCase()}`}>{row.status}</span>,
    sortValue: (row) => row.status,
  },
  { id: 'updated', header: 'Updated', cell: (row) => row.updated, sortValue: (row) => row.updated, align: 'right' },
];

export function DataTableDemo() {
  return (
    <section className="component-demo" aria-labelledby="table-demo-title">
      <h2 id="table-demo-title">Data table</h2>
      <DataTable
        rows={projects}
        columns={columns}
        getRowId={(row) => row.id}
        caption="Project delivery overview"
        searchValue={(row) => `${row.id} ${row.name} ${row.owner} ${row.status}`}
        searchPlaceholder="Search projects…"
        selectable
      />
    </section>
  );
}
