import { MetricPoint, Platform, PostRow, Workspace, Range } from "../types";

export const WORKSPACES: Workspace[] = [
  { id: "ws_1", name: "Acme Creators" },
  { id: "ws_2", name: "Cebu Fitness Co" },
];

function daysForRange(range: Range) {
  if (range === "7d") return 7;
  if (range === "30d") return 30;
  return 90;
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function getMetrics(params: {
  workspaceId: string;
  platform: Platform;
  range: Range;
}): MetricPoint[] {
  const { workspaceId, platform, range } = params;
  const days = daysForRange(range);

  // workspace + platform changes the “shape”
  const seed =
    (workspaceId === "ws_1" ? 1 : 2) * (platform === "instagram" ? 10 : 20);

  const today = new Date();
  let followers = 12000 + seed * 50;

  const points: MetricPoint[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);

    // simple trend + noise
    followers += Math.round(15 + (seed % 7) + Math.random() * 10);
    const er = clamp(
      0.03 + (seed % 5) * 0.002 + (Math.random() - 0.5) * 0.01,
      0.01,
      0.12
    );

    points.push({
      date: d.toISOString().slice(0, 10),
      followers,
      engagementRate: Number(er.toFixed(4)),
    });
  }
  return points;
}

export function getPosts(params: {
  workspaceId: string;
  platform: Platform;
  page: number;
  pageSize: number;
  sort: "views_desc" | "likes_desc" | "newest";
}) {
  const { workspaceId, platform, page, pageSize, sort } = params;

  const total = 137; // pretend big-ish
  const start = (page - 1) * pageSize;
  const end = Math.min(start + pageSize, total);

  // deterministic-ish per workspace/platform
  const base =
    (workspaceId === "ws_1" ? 1000 : 2000) +
    (platform === "instagram" ? 0 : 500);

  const rows: PostRow[] = [];
  for (let i = start; i < end; i++) {
    const views = base + i * 37 + Math.round(Math.random() * 250);
    const likes = Math.round(views * (0.03 + Math.random() * 0.05));
    const comments = Math.round(likes * (0.05 + Math.random() * 0.12));

    const createdAt = new Date();
    createdAt.setDate(createdAt.getDate() - (i % 60));

    rows.push({
      id: `${workspaceId}_${platform}_post_${i}`,
      platform,
      title: `Post #${i + 1} (${platform})`,
      views,
      likes,
      comments,
      createdAt: createdAt.toISOString().slice(0, 10),
    });
  }

  const sorted = [...rows].sort((a, b) => {
    if (sort === "views_desc") return b.views - a.views;
    if (sort === "likes_desc") return b.likes - a.likes;
    return b.createdAt.localeCompare(a.createdAt);
  });

  return { total, rows: sorted };
}
