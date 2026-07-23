"use client";

import { useState } from "react";
import type { FieldConfig } from "./types";

interface ContentFormModalProps<T extends Record<string, any>> {
  title: string;
  fields: FieldConfig<T>[];
  initialValues: T;
  isSaving: boolean;
  onSubmit: (values: T) => void;
  onClose: () => void;
}

export default function ContentFormModal<T extends Record<string, any>>({
  title,
  fields,
  initialValues,
  isSaving,
  onSubmit,
  onClose,
}: ContentFormModalProps<T>) {
  const [values, setValues] = useState<T>(initialValues);

  function handleChange(key: keyof T, value: unknown) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit(values);
  }
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-lg bg-white p-6 space-y-4 max-h-[90vh] overflow-y-auto"
      >
        <h2 className="font-serif text-lg text-neutral-900">{title}</h2>

        {fields.map((field) => {
          const key = field.key as string;
          const value = values[field.key];

          if (field.type === "checkbox") {
            return (
              <div key={key} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={Boolean(value)}
                  onChange={(e) => handleChange(field.key, e.target.checked)}
                />
                <label className="text-sm">{field.label}</label>
              </div>
            );
          }

          if (field.type === "textarea") {
            return (
              <div key={key}>
                <label className="block text-sm font-medium mb-1">
                  {field.label}
                </label>
                <textarea
                  required={field.required}
                  value={(value as string) ?? ""}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  rows={3}
                  className="w-full border border-neutral-300 px-3 py-2 text-sm"
                />
              </div>
            );
          }
          if (field.type === "select") {
            return (
              <div key={key}>
                <label className="block text-sm font-medium mb-1">
                  {field.label}
                </label>
                <select
                  required={field.required}
                  value={(value as string) ?? ""}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  className="w-full border border-neutral-300 px-3 py-2 text-sm"
                >
                  <option value="">Select...</option>
                  {field.options?.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            );
          }

          if (field.type === "date") {
            return (
              <div key={key}>
                <label className="block text-sm font-medium mb-1">
                  {field.label}
                </label>
                <input
                  type="date"
                  value={value ? String(value).slice(0, 10) : ""}
                  onChange={(e) =>
                    handleChange(field.key, e.target.value || undefined)
                  }
                  className="w-full border border-neutral-300 px-3 py-2 text-sm"
                />
              </div>
            );
          }

          return (
            <div key={key}>
              <label className="block text-sm font-medium mb-1">
                {field.label}
              </label>
              <input
                type={field.type === "number" ? "number" : "text"}
                required={field.required}
                value={(value as string | number) ?? ""}
                onChange={(e) =>
                  handleChange(
                    field.key,
                    field.type === "number"
                      ? e.target.value === ""
                        ? null
                        : Number(e.target.value)
                      : e.target.value,
                  )
                }
                className="w-full border border-neutral-300 px-3 py-2 text-sm"
              />
            </div>
          );
        })}

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm text-neutral-600"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="rounded-md bg-neutral-900 text-white px-5 py-2 text-sm font-medium disabled:opacity-60"
          >
            {isSaving ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}
