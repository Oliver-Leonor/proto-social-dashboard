export type Platform = "instagram" | "tiktok";

export type Workspace = {
  id: string;
  name: string;
};

export type MetricPoint = {
  date: string; // ISO date
  followers: number;
  engagementRate: number; // 0..1
};

export type PostRow = {
  id: string;
  platform: Platform;
  title: string;
  views: number;
  likes: number;
  comments: number;
  createdAt: string; // ISO date
};

export type Range = "7d" | "30d" | "90d";
