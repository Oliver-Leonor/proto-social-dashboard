import { NextResponse } from "next/server";
import { getPosts } from "../../data/mock";
import { sleep } from "../../lib/sleep";
import { Platform } from "../../types";

export async function GET(req: Request) {
  await sleep(450);

  const { searchParams } = new URL(req.url);
  const workspaceId = searchParams.get("workspaceId") ?? "ws_1";
  const platform = (searchParams.get("platform") ?? "instagram") as Platform;
  const page = Number(searchParams.get("page") ?? "1");
  const pageSize = Number(searchParams.get("pageSize") ?? "10");
  const sort = (searchParams.get("sort") ?? "views_desc") as
    | "views_desc"
    | "likes_desc"
    | "newest";

  const data = getPosts({ workspaceId, platform, page, pageSize, sort });
  return NextResponse.json(data);
}
