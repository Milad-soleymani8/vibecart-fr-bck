"use client";

import { useState } from "react";

import { useAdminUsers, useUpdateUser } from "@/hooks/useAdminUsers";

export default function AdminUsersPage() {
  const [page, setPage] = useState(1);
  const { data, isPending } = useAdminUsers(page);
  const updateUser = useUpdateUser();

  return (
    <div>
      <h1 className="font-serif text-2xl text-neutral-900 mb-6">Users</h1>

      {isPending && <p className="text-sm text-neutral-500">Loading...</p>}

      {!isPending && data && (
        <>
          <div className="rounded-lg border border-neutral-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-neutral-50 text-left text-neutral-500">
                <tr>
                  <th className="px-4 py-2.5">Name</th>
                  <th className="px-4 py-2.5">Email</th>
                  <th className="px-4 py-2.5">Role</th>
                  <th className="px-4 py-2.5">Active</th>
                </tr>
              </thead>
              <tbody>
                {data.data.map((user) => (
                  <tr key={user.id} className="border-t border-neutral-100">
                    <td className="px-4 py-2.5">
                      {user.firstName} {user.lastName}
                    </td>
                    <td className="px-4 py-2.5">{user.email}</td>
                    <td className="px-4 py-2.5">
                      <select
                        value={user.role}
                        onChange={(e) =>
                          updateUser.mutate({
                            id: user.id,
                            data: { role: e.target.value },
                          })
                        }
                        disabled={updateUser.isPending}
                        className="border border-neutral-300 rounded px-2 py-1 text-xs"
                      >
                        <option value="CUSTOMER">CUSTOMER</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                    </td>
                    <td className="px-4 py-2.5">
                      <input
                        type="checkbox"
                        checked={user.isActive}
                        disabled={updateUser.isPending}
                        onChange={(e) =>
                          updateUser.mutate({
                            id: user.id,
                            data: { isActive: e.target.checked },
                          })
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={page <= 1}
              className="px-3 py-1.5 text-sm border border-neutral-300 rounded disabled:opacity-40"
            >
              Prev
            </button>
            <span className="text-sm text-neutral-500">
              Page {data.pagination.page} of {data.pagination.totalPages}
            </span>
            <button
              onClick={() =>
                setPage((p) => Math.min(p + 1, data.pagination.totalPages))
              }
              disabled={page >= data.pagination.totalPages}
              className="px-3 py-1.5 text-sm border border-neutral-300 rounded disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
