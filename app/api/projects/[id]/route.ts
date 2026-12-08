import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma, publicOwner } from "@/lib/prisma";
import { checkAdminCode } from "@/lib/admin";
import { firstIssue, updateProjectSchema } from "@/lib/validation";

type Ctx = { params: Promise<{ id: string }> };

function notFoundOr500(e: unknown, action: string) {
  if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }
  console.error(`${action} /api/projects/[id] error:`, e);
  return NextResponse.json({ error: `${action} failed` }, { status: 500 });
}

// Editing and deleting projects requires the admin code (x-admin-code header).
export async function PATCH(req: Request, context: Ctx) {
  const auth = checkAdminCode(req, null);
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });

  let data;
  try {
    data = updateProjectSchema.parse(await req.json());
  } catch (e) {
    return NextResponse.json({ error: firstIssue(e) }, { status: 400 });
  }

  try {
    const { id } = await context.params;
    const updated = await prisma.project.update({
      where: { id },
      data: {
        title: data.title,
        summary: data.summary === undefined ? undefined : data.summary || null,
        tags: data.tags,
      },
      include: { owner: publicOwner },
    });
    return NextResponse.json(updated);
  } catch (e) {
    return notFoundOr500(e, "Update");
  }
}

export async function DELETE(req: Request, context: Ctx) {
  const auth = checkAdminCode(req, null);
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });

  try {
    const { id } = await context.params;
    await prisma.project.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return notFoundOr500(e, "Delete");
  }
}
