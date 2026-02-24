"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
  SortingState,
  ColumnFiltersState,
} from "@tanstack/react-table";
import { motion, AnimatePresence } from "motion/react";
import { MOCK_TRANSACTIONS } from "@/data/mockData";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export type Transaction = (typeof MOCK_TRANSACTIONS)[0];

const STATUS_OPTIONS = ["Paid", "Pending", "Overdue"] as const;

const statusStyles: Record<string, string> = {
  Paid: "bg-emerald-100 text-emerald-800",
  Pending: "bg-blue-100 text-blue-800",
  Overdue: "bg-rose-100 text-rose-800",
};

function SortIcon({ direction }: { direction: false | "asc" | "desc" }) {
  return (
    <span className="material-symbols-outlined text-[14px] ml-0.5 opacity-60 align-middle">
      {direction === "asc" ? "arrow_upward" : direction === "desc" ? "arrow_downward" : "unfold_more"}
    </span>
  );
}

export function TransactionsTable() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [activeStatuses, setActiveStatuses] = useState<Set<string>>(new Set());
  const filterRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setFilterOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Sync activeStatuses → columnFilters
  useEffect(() => {
    if (activeStatuses.size === 0) {
      setColumnFilters([]);
    } else {
      setColumnFilters([{ id: "status", value: Array.from(activeStatuses) }]);
    }
  }, [activeStatuses]);

  function toggleStatus(s: string) {
    setActiveStatuses((prev) => {
      const next = new Set(prev);
      next.has(s) ? next.delete(s) : next.add(s);
      return next;
    });
  }

  const columns: ColumnDef<Transaction>[] = useMemo(
    () => [
      {
        accessorKey: "customer",
        header: "Customer",
        enableSorting: false,
        filterFn: "auto",
        cell: ({ row }) => {
          const customer = row.original.customer;
          return (
            <div className="flex items-center gap-3">
              <Avatar className="size-9 rounded-full bg-gray-200">
                <AvatarImage src={customer.avatar} alt={customer.name} />
                <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="font-medium text-slate-900">{customer.name}</span>
                <span className="text-xs text-slate-500">{customer.email}</span>
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "date",
        header: ({ column }) => (
          <button
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="flex items-center select-none hover:text-slate-900 transition-colors"
          >
            Date
            <SortIcon direction={column.getIsSorted()} />
          </button>
        ),
        cell: ({ row }) => <span className="text-slate-500">{row.getValue("date")}</span>,
        sortingFn: (a, b) => new Date(a.original.date).getTime() - new Date(b.original.date).getTime(),
      },
      {
        accessorKey: "amount",
        header: ({ column }) => (
          <button
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="flex items-center select-none hover:text-slate-900 transition-colors"
          >
            Amount
            <SortIcon direction={column.getIsSorted()} />
          </button>
        ),
        cell: ({ row }) => <span className="font-semibold text-slate-900">{row.getValue("amount")}</span>,
        sortingFn: (a, b) => a.original.amountCents - b.original.amountCents,
      },
      {
        accessorKey: "status",
        header: "Status",
        filterFn: (row, _columnId, filterValue: string[]) => filterValue.includes(row.original.status),
        cell: ({ row }) => {
          const status = row.getValue("status") as string;
          return (
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
                statusStyles[status] ?? "bg-gray-100 text-gray-800"
              }`}
            >
              {status}
            </span>
          );
        },
      },
      {
        id: "actions",
        header: () => <div className="text-right">Action</div>,
        enableSorting: false,
        cell: () => (
          <div className="text-right">
            <button className="text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-[20px]">more_horiz</span>
            </button>
          </div>
        ),
      },
    ],
    [],
  );

  const table = useReactTable({
    data: MOCK_TRANSACTIONS,
    columns,
    state: { sorting, globalFilter, columnFilters },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    globalFilterFn: (row, _columnId, filterValue) => {
      const q = String(filterValue).toLowerCase();
      return (
        row.original.customer.name.toLowerCase().includes(q) ||
        row.original.customer.email.toLowerCase().includes(q) ||
        row.original.id.toLowerCase().includes(q)
      );
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } },
  });

  const hasActiveFilter = activeStatuses.size > 0;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)] lg:col-span-2 overflow-hidden flex flex-col">
      {/* Header row */}
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-3">
        <h3 className="text-lg font-bold text-slate-900 shrink-0">Latest Transactions</h3>
        <div className="flex w-full sm:w-auto items-center gap-2 min-w-0">
          {/* Search */}
          <div className="relative flex-1 sm:flex-initial min-w-0 sm:max-w-[220px]">
            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 material-symbols-outlined text-[16px] text-slate-400 pointer-events-none">
              search
            </span>
            <input
              type="text"
              placeholder="Search..."
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white pl-8 pr-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
            />
          </div>

          {/* Filter */}
          <div className="relative" ref={filterRef}>
            <button
              onClick={() => setFilterOpen((v) => !v)}
              className={`flex items-center gap-1 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                hasActiveFilter
                  ? "border-primary bg-primary/5 text-primary"
                  : "border-gray-200 bg-white text-slate-600 hover:bg-gray-50"
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">filter_list</span>
              Filter
              {hasActiveFilter && (
                <span className="ml-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                  {activeStatuses.size}
                </span>
              )}
            </button>

            {filterOpen && (
              <div className="absolute right-0 top-full mt-1 z-20 w-[160px] rounded-xl border border-gray-200 bg-white shadow-lg p-2">
                <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Status</p>
                {STATUS_OPTIONS.map((s) => (
                  <label
                    key={s}
                    className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-slate-700 hover:bg-gray-50"
                  >
                    <input
                      type="checkbox"
                      className="accent-primary"
                      checked={activeStatuses.has(s)}
                      onChange={() => toggleStatus(s)}
                    />
                    <span
                      className={`inline-block w-1.5 h-1.5 rounded-full ${
                        s === "Paid" ? "bg-emerald-500" : s === "Pending" ? "bg-blue-500" : "bg-rose-500"
                      }`}
                    />
                    {s}
                  </label>
                ))}
                {hasActiveFilter && (
                  <button
                    onClick={() => setActiveStatuses(new Set())}
                    className="mt-1 w-full rounded-lg px-2 py-1 text-xs text-slate-500 hover:bg-gray-100 transition-colors text-left"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto flex-1">
        <Table className="w-full text-left">
          <TableHeader className="border-b border-gray-100">
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id} className="hover:bg-transparent">
                {hg.headers.map((h) => (
                  <TableHead key={h.id} className="px-4 py-3 text-xs font-semibold uppercase text-slate-500 h-auto">
                    {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody className="divide-y divide-gray-50 text-sm">
            {table.getRowModel().rows?.length ? (
              <AnimatePresence initial={false}>
                {table.getRowModel().rows.map((row) => (
                  <motion.tr
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    key={row.id}
                    className="group hover:bg-gray-50/50 transition-colors border-0 cursor-pointer border-b border-gray-50"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="px-4 py-3">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </motion.tr>
                ))}
              </AnimatePresence>
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center text-slate-400">
                  No transactions found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {table.getPageCount() > 1 && (
        <div className="mt-4 flex items-center justify-between text-xs text-slate-500 border-t border-gray-100 pt-3">
          <span>
            {table.getState().pagination.pageIndex * 10 + 1}–
            {Math.min((table.getState().pagination.pageIndex + 1) * 10, table.getFilteredRowModel().rows.length)} of{" "}
            {table.getFilteredRowModel().rows.length} transactions
          </span>
          <div className="flex gap-1">
            <button
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="flex items-center rounded-lg border border-gray-200 px-2 py-1 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">chevron_left</span>
            </button>
            <button
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="flex items-center rounded-lg border border-gray-200 px-2 py-1 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
