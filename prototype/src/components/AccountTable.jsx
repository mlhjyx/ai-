import { useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import clsx from "clsx";
import { toneLabels } from "../schema/actionState";

export function AccountTable({ accountsForTable, selectedAccountId, setSelectedAccountId }) {
  const [sorting, setSorting] = useState([{ id: "score", desc: true }]);
  const columns = useMemo(() => [
    {
      accessorKey: "company",
      header: "客户",
      cell: ({ row }) => (
        <div>
          <strong>{row.original.company}</strong>
          <small>{row.original.country} · {row.original.industry}</small>
        </div>
      ),
    },
    {
      accessorKey: "type",
      header: "类型",
    },
    {
      accessorKey: "temperature",
      header: "温度",
      cell: ({ row }) => <span className={clsx("temp-pill", row.original.temperature)}>{toneLabels[row.original.temperature]}</span>,
    },
    {
      accessorKey: "score",
      header: "匹配分",
      cell: ({ getValue }) => <strong>{getValue()}</strong>,
    },
    {
      accessorKey: "signal",
      header: "最近信号",
    },
    {
      accessorKey: "stage",
      header: "阶段",
    },
  ], []);

  const table = useReactTable({
    data: accountsForTable,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="account-table-wrap">
      <table className="account-table">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  <button onClick={header.column.getToggleSortingHandler()}>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    <span>{header.column.getIsSorted() === "asc" ? "↑" : header.column.getIsSorted() === "desc" ? "↓" : ""}</span>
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
              className={row.original.id === selectedAccountId ? "active" : ""}
              onClick={() => setSelectedAccountId(row.original.id)}
            >
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

