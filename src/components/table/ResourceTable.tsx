import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import { ArrowDownUp, Filter } from "lucide-react";
import { useMemo } from "react";
import { useConsoleStore } from "../../store/consoleStore";
import type { ResourceNode } from "../../types/observability";
import { MetaText, StatusPill, Surface } from "../common";

const columns: ColumnDef<ResourceNode>[] = [
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusPill state={row.original.status} />,
  },
  {
    accessorKey: "name",
    header: "Resource",
    cell: ({ row }) => (
      <div>
        <div className="font-medium text-zinc-100">{row.original.name}</div>
        <MetaText>{row.original.traceId}</MetaText>
      </div>
    ),
  },
  { accessorKey: "region", header: "Region" },
  { accessorKey: "pop", header: "POP" },
  { accessorKey: "node", header: "Node" },
  { accessorKey: "version", header: "Version" },
  {
    accessorKey: "latencyMs",
    header: "Latency",
    cell: ({ getValue }) => `${getValue<number>()}ms`,
  },
  {
    accessorKey: "errorRate",
    header: "Err %",
    cell: ({ getValue }) => `${getValue<number>().toFixed(2)}%`,
  },
  {
    accessorKey: "cpu",
    header: "CPU",
    cell: ({ getValue }) => `${getValue<number>()}%`,
  },
  {
    accessorKey: "memory",
    header: "MEM",
    cell: ({ getValue }) => `${getValue<number>()}%`,
  },
  { accessorKey: "uptime", header: "Uptime" },
];

export function ResourceTable() {
  const resources = useConsoleStore((state) => state.resources);
  const query = useConsoleStore((state) => state.query);
  const setQuery = useConsoleStore((state) => state.setQuery);
  const setSelectedResourceId = useConsoleStore((state) => state.setSelectedResourceId);
  const data = useMemo(() => resources, [resources]);

  // TanStack Table intentionally returns function handles for row/header models.
  // The React Compiler compatibility lint is safe to suppress at this integration point.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    state: { globalFilter: query },
    onGlobalFilterChange: setQuery,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <Surface
      title="Resource Inventory"
      className="min-h-[360px]"
      action={
        <label className="flex h-7 items-center gap-2 border border-zinc-700 bg-zinc-900 px-2 text-[12px] text-zinc-500">
          <Filter size={13} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-52 bg-transparent text-zinc-200 outline-none"
            placeholder="Filter resources"
            aria-label="Filter resources"
          />
        </label>
      }
    >
      <div className="max-h-[326px] overflow-auto">
        <table className="w-full min-w-[1080px] border-collapse text-[12px]">
          <thead className="sticky top-0 z-10 bg-zinc-900">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="border-b border-r border-zinc-800 px-2 py-2 text-left font-medium text-zinc-400"
                  >
                    <button
                      type="button"
                      className="flex items-center gap-1"
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      <ArrowDownUp size={11} />
                    </button>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="cursor-pointer border-b border-zinc-900 hover:bg-zinc-900"
                onClick={() => setSelectedResourceId(row.original.id)}
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="border-r border-zinc-900 px-2 py-1.5 text-zinc-300">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Surface>
  );
}
