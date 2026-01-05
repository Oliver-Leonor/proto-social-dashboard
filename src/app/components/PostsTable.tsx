"use client";

import { useMemo, useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import {
  ColumnDef,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useDashboardStore } from "../stores/useDashboardStore";
import { PostRow } from "../types";

async function fetchPosts(params: Record<string, string>) {
  const q = new URLSearchParams(params);
  const res = await fetch(`/api/posts?${q.toString()}`);
  if (!res.ok) throw new Error("Failed to load posts");
  return res.json() as Promise<{ total: number; rows: PostRow[] }>;
}

export function PostsTable() {
  const workspaceId = useDashboardStore((s) => s.workspaceId);
  const platform = useDashboardStore((s) => s.platform);

  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [sort, setSort] = useState<"views_desc" | "likes_desc" | "newest">(
    "views_desc"
  );

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["posts", workspaceId, platform, page, pageSize, sort],
    queryFn: () =>
      fetchPosts({
        workspaceId,
        platform,
        page: String(page),
        pageSize: String(pageSize),
        sort,
      }),
    placeholderData: keepPreviousData,
  });

  const columns = useMemo<ColumnDef<PostRow>[]>(
    () => [
      { header: "Title", accessorKey: "title" },
      { header: "Platform", accessorKey: "platform" },
      { header: "Views", accessorKey: "views" },
      { header: "Likes", accessorKey: "likes" },
      { header: "Comments", accessorKey: "comments" },
      { header: "Date", accessorKey: "createdAt" },
    ],
    []
  );

  const table = useReactTable({
    data: data?.rows ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-zinc-600">
          Workspace: <span className="font-medium">{workspaceId}</span> •
          Platform: <span className="font-medium">{platform}</span>
        </div>

        <div className="flex items-center gap-2">
          <select
            className="rounded-md border px-3 py-2 text-sm"
            value={sort}
            onChange={(e) => {
              setPage(1);
              setSort(e.target.value as any);
            }}
          >
            <option value="views_desc">Sort: Views</option>
            <option value="likes_desc">Sort: Likes</option>
            <option value="newest">Sort: Newest</option>
          </select>

          <button
            className="rounded-md border px-3 py-2 text-sm"
            onClick={() => refetch()}
          >
            Refresh
          </button>
        </div>
      </div>

      {isLoading && <div className="text-sm text-zinc-600">Loading posts…</div>}

      {isError && (
        <div className="text-sm">
          Failed to load posts.{" "}
          <button className="underline" onClick={() => refetch()}>
            Retry
          </button>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((h) => (
                  <th key={h.id} className="py-2 text-left font-medium">
                    {String(h.column.columnDef.header)}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-b last:border-0">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="py-2">
                    {String(cell.getValue())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-xs text-zinc-500">
          Page {page} of {totalPages} • Total {total}
        </div>

        <div className="flex gap-2">
          <button
            className="rounded-md border px-3 py-2 text-sm disabled:opacity-50"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Prev
          </button>
          <button
            className="rounded-md border px-3 py-2 text-sm disabled:opacity-50"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
