"use client";

import { useQuery } from "@tanstack/react-query";
import { useDashboardStore } from "../stores/useDashboardStore";
import { Workspace } from "../types";

async function fetchWorkspaces(): Promise<{ workspaces: Workspace[] }> {
  const res = await fetch("/api/workspaces");
  if (!res.ok) throw new Error("Failed to load workspaces");
  return res.json();
}

export function WorkspaceSwitcher() {
  const workspaceId = useDashboardStore((s) => s.workspaceId);
  const setWorkspaceId = useDashboardStore((s) => s.setWorkspaceId);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["workspaces"],
    queryFn: fetchWorkspaces,
  });

  if (isLoading)
    return <div className="text-sm text-zinc-500">Loading workspaces…</div>;
  if (isError)
    return (
      <button className="text-sm underline" onClick={() => refetch()}>
        Retry loading workspaces
      </button>
    );

  // ignore select
  return (
    <select
      className="rounded-md border bg-white px-3 py-2 text-sm text-zinc-900"
      value={workspaceId}
      onChange={(e) => setWorkspaceId(e.target.value)}
    >
      {data?.workspaces.map((w) => (
        <option key={w.id} value={w.id}>
          {w.name}
        </option>
      ))}
    </select>
  );
}
