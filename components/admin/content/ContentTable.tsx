"use client";

import { Plus, Pencil, Trash2 } from "lucide-react";
import type { ColumnConfig } from "./types";

interface ContentTableProps<T extends { id: string }> {
  title: string;
  items: T[];
  columns: ColumnConfig<T>[];
  onCreate: () => void;
  onEdit: (item: T) => void;
  onDelete: (item: T) => void;
}

export default function ContentTable<T extends { id: string }>({
  title,
  items,
  columns,
  onCreate,
  onEdit,
  onDelete,
}: ContentTableProps<T>) {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl text-neutral-900">{title}</h1>
        <button
          onClick={onCreate}
          className="flex items-center gap-2 rounded-md bg-neutral-900 text-white px-4 py-2 text-sm font-medium"
        >
          <Plus size={16} />
          New
        </button>
      </div>

      <div className="rounded-lg border border-neutral-200 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-neutral-50 text-left text-neutral-500">
            <tr>
              {columns.map((col) => (
                <th key={String(col.key)} className="px-4 py-2.5">
                  {col.label}
                </th>
              ))}
              <th className="px-4 py-2.5" />
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-neutral-100">
                {columns.map((col) => (
                  <td key={String(col.key)} className="px-4 py-2.5">
                    {col.render
                      ? col.render(item)
                      : String(item[col.key] ?? "—")}
                  </td>
                ))}
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onEdit(item)}
                      className="text-neutral-500 hover:text-neutral-900"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => onDelete(item)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
