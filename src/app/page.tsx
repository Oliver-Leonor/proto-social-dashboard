"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { WorkspaceSwitcher } from "./components/WorkspaceSwitcher";
import { FiltersBar } from "./components/FiltersBar";
import { MetricsCards } from "./components/MetricsCards";
import { MetricsChart } from "./components/MetricsChart";
import { useDashboardStore } from "./stores/useDashboardStore";
import { MetricPoint } from "./types";

async function fetchMetrics(params: {
  workspaceId: string;
  platform: string;
  range: string;
}) {
  const q = new URLSearchParams(params);
  const res = await fetch(`/api/metrics?${q.toString()}`);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body?.error ?? "Failed to load metrics");
  }
  return res.json() as Promise<{ points: MetricPoint[] }>;
}

export default function DashboardPage() {
  const workspaceId = useDashboardStore((s) => s.workspaceId);
  const platform = useDashboardStore((s) => s.platform);
  const range = useDashboardStore((s) => s.range);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["metrics", workspaceId, platform, range],
    queryFn: () => fetchMetrics({ workspaceId, platform, range }),
  });

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-semibold">Social Analytics Dashboard</h1>
          <p className="text-sm text-zinc-500">
            Mock data • React Query + Zustand • App Router
          </p>
        </div>

        <div className="flex items-center gap-3">
          <WorkspaceSwitcher />
          <Link className="rounded-md border px-3 py-2 text-sm" href="/posts">
            View Posts
          </Link>
        </div>
      </header>

      <section className="flex items-center justify-between gap-3">
        <FiltersBar />
      </section>

      {isLoading && (
        <div className="rounded-xl border bg-white p-4">Loading metrics…</div>
      )}

      {isError && (
        <div className="rounded-xl border bg-white p-4">
          <div className="text-sm font-medium">Couldn’t load metrics</div>
          <div className="mt-1 text-sm text-zinc-600">
            {(error as Error).message}
          </div>
          <button
            className="mt-3 rounded-md border px-3 py-2 text-sm"
            onClick={() => refetch()}
          >
            Retry
          </button>
        </div>
      )}

      {data?.points?.length ? (
        <>
          <MetricsCards points={data.points} />
          <MetricsChart points={data.points} />
        </>
      ) : null}
    </main>
  );
}
