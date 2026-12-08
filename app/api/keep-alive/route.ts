// app/api/keep-alive/route.ts
// Daily ping that runs a tiny real query so the Supabase free-tier project
// is never idle long enough (~7 days) to be paused.
// Called by the Vercel cron in vercel.json and by .github/workflows/keep-alive.yml.
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  // If CRON_SECRET is set, require "Authorization: Bearer <CRON_SECRET>".
  // Vercel cron sends this header automatically when the env var exists.
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const projects = await prisma.project.count();
    return NextResponse.json({ ok: true, projects, at: new Date().toISOString() });
  } catch (err) {
    console.error("Keep-alive query failed:", err);
    return NextResponse.json({ ok: false, error: "Database unreachable" }, { status: 503 });
  }
}
