"use client";

import { useDashboardStore } from "../stores/useDashboardStore";
import { Platform, Range } from "../types";

export function FiltersBar() {
  const platform = useDashboardStore((s) => s.platform);
  const range = useDashboardStore((s) => s.range);
  const setPlatform = useDashboardStore((s) => s.setPlatform);
  const setRange = useDashboardStore((s) => s.setRange);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        className="rounded-md border bg-white px-3 py-2 text-sm text-zinc-900"
        value={range}
        onChange={(e) => setRange(e.target.value as Range)}
      >
        <option value="instagram">Instagram</option>
        <option value="tiktok">TikTok</option>
      </select>

      <select
        className="rounded-md border bg-white px-3 py-2 text-sm text-zinc-900"
        value={range}
        onChange={(e) => setRange(e.target.value as Range)}
      >
        <option value="7d">Last 7 days</option>
        <option value="30d">Last 30 days</option>
        <option value="90d">Last 90 days</option>
      </select>
    </div>
  );
}
