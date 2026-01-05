import { MetricPoint } from "../types";

export function MetricsCards({ points }: { points: MetricPoint[] }) {
  const last = points[points.length - 1];
  const first = points[0];

  const followerGrowth = last.followers - first.followers;
  const avgER =
    points.reduce((sum, p) => sum + p.engagementRate, 0) /
    Math.max(points.length, 1);

  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Card title="Followers" value={last.followers.toLocaleString()} />
      <Card
        title="Follower growth"
        value={`+${followerGrowth.toLocaleString()}`}
      />
      <Card
        title="Avg engagement rate"
        value={`${(avgER * 100).toFixed(1)}%`}
      />
    </div>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <div className="text-xs text-zinc-500">{title}</div>
      <div className="mt-1 text-2xl font-semibold text-zinc-900">{value}</div>
    </div>
  );
}
