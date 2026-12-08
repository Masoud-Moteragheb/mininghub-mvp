// app/api/projects/route.ts
import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma, publicOwner } from "@/lib/prisma";
import { createProjectSchema, firstIssue } from "@/lib/validation";

const DEMO_OWNER_EMAIL = "demo@mininghub.local";

export async function GET() {
  try {
    const items = await prisma.project.findMany({
      orderBy: { createdAt: "desc" },
      include: { owner: publicOwner },
    });
    return NextResponse.json(items);
  } catch (e) {
    console.error("GET /api/projects error:", e);
    return NextResponse.json({ error: "Failed to load projects" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  let body: z.infer<typeof createProjectSchema>;
  try {
    body = createProjectSchema.parse(await req.json());
  } catch (e) {
    return NextResponse.json({ error: firstIssue(e, "Invalid payload") }, { status: 400 });
  }

  try {
    // Until real accounts exist, all projects belong to the demo user.
    const user = await prisma.user.upsert({
      where: { email: DEMO_OWNER_EMAIL },
      update: {},
      create: { email: DEMO_OWNER_EMAIL, name: "Demo User" },
    });

    const project = await prisma.project.create({
      data: {
        title: body.title,
        summary: body.summary || null,
        tags: body.tags ?? [],
        ownerId: user.id,
      },
      include: { owner: publicOwner },
    });

    return NextResponse.json({ project }, { status: 201 });
  } catch (e) {
    console.error("POST /api/projects error:", e);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
