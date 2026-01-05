import { NextResponse } from "next/server";
import { getMetrics } from "../../data/mock";
import { sleep } from "../../lib/sleep";
import { Platform, Range } from "../../types";

export async function GET(req: Request) {
  await sleep(350);

  const { searchParams } = new URL(req.url);
  const workspaceId = searchParams.get("workspaceId") ?? "ws_1";
  const platform = (searchParams.get("platform") ?? "instagram") as Platform;
  const range = (searchParams.get("range") ?? "7d") as Range;

  // simulate occasional failure to show error states
  if (Math.random() < 0.03) {
    return NextResponse.json(
      { error: "Temporary metrics error. Please retry." },
      { status: 500 }
    );
  }

  const points = getMetrics({ workspaceId, platform, range });
  return NextResponse.json({ points });
}
