import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Platform, Range } from "../types";

type State = {
  workspaceId: string;
  platform: Platform;
  range: Range;

  setWorkspaceId: (id: string) => void;
  setPlatform: (p: Platform) => void;
  setRange: (r: Range) => void;
};

export const useDashboardStore = create<State>()(
  persist(
    (set) => ({
      workspaceId: "ws_1",
      platform: "instagram",
      range: "7d",

      setWorkspaceId: (workspaceId) => set({ workspaceId }),
      setPlatform: (platform) => set({ platform }),
      setRange: (range) => set({ range }),
    }),
    { name: "ota-dashboard-store" }
  )
);
