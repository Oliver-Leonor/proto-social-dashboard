import { NextResponse } from "next/server";
import { WORKSPACES } from "../../data/mock";
import { sleep } from "../../lib/sleep";

export async function GET() {
  await sleep(250);
  return NextResponse.json({ workspaces: WORKSPACES });
}
