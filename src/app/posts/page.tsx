"use client";

import Link from "next/link";
import { PostsTable } from "../components/PostsTable";

export default function PostsPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Posts</h1>
          <p className="text-sm text-zinc-500">
            TanStack Table + server pagination
          </p>
        </div>
        <Link className="rounded-md border px-3 py-2 text-sm" href="/">
          Back to Dashboard
        </Link>
      </header>

      <PostsTable />
    </main>
  );
}
