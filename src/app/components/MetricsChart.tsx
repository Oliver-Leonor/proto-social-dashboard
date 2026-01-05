"use client";

import { MetricPoint } from "../types";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export function MetricsChart({ points }: { points: MetricPoint[] }) {
  const data = points.map((p) => ({
    date: p.date.slice(5), // MM-DD
    followers: p.followers,
    engagementRate: Number((p.engagementRate * 100).toFixed(2)),
  }));

  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <div className="mb-3 text-sm font-medium text-zinc-900">
        Followers & Engagement Rate
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="date" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="followers"
              dot={false}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="engagementRate"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
