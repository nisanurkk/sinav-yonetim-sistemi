
import { useState } from "react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";

interface DataTableProps {
  columns: string[];
  rows: (string | number)[][];
}

export default function DataTable({
  columns,
  rows,
}: DataTableProps) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const filtered = rows.filter((row) =>
    row.some((cell) =>
      String(cell)
        .toLocaleLowerCase("tr")
        .includes(search.toLocaleLowerCase("tr"))
    )
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / pageSize)
  );

  const visibleRows = filtered.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm">
      <div className="p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search
            size={18}
            className="absolute left-3 top-3 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Tabloda ara..."
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:border-blue-500"
          />
        </div>

        <span className="text-sm text-slate-500">
          {filtered.length} kayıt
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left whitespace-nowrap">
          <thead className="bg-[#f0f4fa] text-[#1c4082]">
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  className="px-5 py-4 font-semibold"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {visibleRows.map((row, index) => (
              <tr
                key={index}
                className="border-b border-slate-100 hover:bg-slate-50"
              >
                {row.map((cell, i) => (
                  <td key={i} className="px-5 py-4">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}

            {visibleRows.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center py-12 text-slate-400"
                >
                  Kayıt bulunamadı.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="p-4 flex items-center justify-between">
        <p className="text-xs text-slate-500">
          Sayfa {page} / {totalPages}
        </p>

        <div className="flex items-center gap-3">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="border border-slate-200 rounded-lg p-2 disabled:opacity-30"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            disabled={page >= totalPages}
            onClick={() => setPage(page + 1)}
            className="border border-slate-200 rounded-lg p-2 disabled:opacity-30"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
